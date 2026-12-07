---
title: "Real-Time TCP Status Broadcaster in Go"
seoTitle: "Real-time TCP status broadcaster in Go"
description: "Build a real-time status broadcaster in Go: a mutex-guarded event manager, listeners you can add and remove, and a TCP server that pushes JSON to every client."
date: "2025-05-30"
lang: "en"
slug: "go-tcp-status-broadcaster"
type: "articulo"
tags: ["Go", "TCP", "Concurrency"]
originalUrl: "https://medium.com/@pedrofm/real-time-tcp-status-broadcaster-in-go-38a7f4f05911"
translations: {}
---

For my job, I needed to build a system in which different programs could access the status of an application we’re writing. Whenever the status changes, all connected programs should be notified with the new data.

In this post, I’ll show you how to implement the core of this system so you can adapt and extend it for your own use case.

Below is a simple diagram of what we’re going to build:

![Diagram: an external trigger calls UpdateStatus(), which sets currentStatus and calls StatusBroadcaster(), which broadcasts to TCP clients A, B and N](/assets/blog/go-tcp-status-broadcaster/1.webp)

## Defining and Updating the Status

First, we create the data structure for the status we’ll emit, and the functions to update and retrieve it:

```go
type Status struct {
    Usable bool `json:"usable"`
}

var currentStatus = Status{
    Usable: false,
}

func UpdateStatus(newStatus Status) error {
    currentStatus = newStatus

    // here we could log the new status

    // here we will send the status to the broadcaster,
    // but we need to implement that first

    return nil
}

func GetStatus() Status {
    return currentStatus
}
```

**What this does**:

-   Defines a Status type (you can extend this with more fields).
-   Keeps a global currentStatus.
-   Provides UpdateStatus to change the status, and GetStatus to read it.

## Building the Event Manager

Next, we need something that lets us broadcast updates to multiple listeners:

```go
type StatusListener func(Status)

type StatusEventManager struct {
    listeners map[int]StatusListener
    nextID    int
    mutex     sync.Mutex
}

func (m *StatusEventManager) broadcast(newStatus Status) {
    m.mutex.Lock()
    defer m.mutex.Unlock()

    for _, listener := range m.listeners {
        listener(newStatus)
    }
}

func newEventManager() *StatusEventManager {
    return &StatusEventManager{
        listeners: make(map[int]StatusListener),
        nextID:    0,
    }
}
```

-   We store listeners in a map\[int\]StatusListener so we can add and remove them by ID.
-   We guard access with a sync.Mutex because multiple goroutines will register or fire events concurrently.
-   The broadcast method invokes every listener with the new status.

## Hooking Up the Broadcaster

Wire the manager into your UpdateStatus function so updates actually get sent:

```go
var StatusBroadcaster = mgr.broadcast

func UpdateStatus(newStatus Status) error {
    currentStatus = newStatus

    if StatusBroadcaster == nil {
        // handle this error case as needed
    } else {
        StatusBroadcaster(currentStatus)
    }

    return nil
}
```

We create a var StatusBroadcaster to be sure we only have one broadcaster that handles all the listeners, and I export it in case you need to set it up diferently for unit testing or other purpose.

Now, whenever UpdateStatus is called, every registered listener will receive the new status.

## Adding and Removing Listeners

We need helper functions to manage our listeners:

```go
func AddListener(listener StatusListener) int {
    if mgr == nil {
        // handle or log this error
        return -1
    }

    mgr.mutex.Lock()
    defer mgr.mutex.Unlock()

    id := mgr.nextID
    mgr.nextID++
    mgr.listeners[id] = listener
    return id
}

func RemoveListener(id int) {
    if mgr == nil {
        // handle or log this error
        return
    }

    mgr.mutex.Lock()
    defer mgr.mutex.Unlock()

    delete(mgr.listeners, id)
}
```

-   **AddListener** returns a unique ID so you can later remove that listener.
-   **RemoveListener** deregisters it by ID.

## Simple TCP Server

To let external clients connect and receive updates, we expose a basic TCP server:

```go
const (
    HOST = "localhost"
    PORT = "4444"
    TYPE = "tcp"
)

func StartServer() error {
    listener, err := net.Listen(TYPE, HOST+":"+PORT)
    if err != nil {
        return err
    }

    go func() {
        for {
            conn, err := listener.Accept()
            if err != nil {
                // log or handle the error, then continue
                continue
            }
            go handleConnection(conn)
        }
    }()

    return nil
}
```

-   Listens on localhost:4444.
-   Accepts each connection in its own goroutine so the main loop never blocks.

## Handling Connections

Finally, we send the current status on connect and push updates as they happen:

```go
func sendStatus(conn net.Conn, status Status) {
    data, err := json.Marshal(status)
    if err != nil {
        misc.Error(err.Error())  // ← Clarify what misc.Error does
        return
    }
    conn.Write(append(data, '\n'))
}

func handleConnection(conn net.Conn) {
    defer conn.Close()

    // Send the initial status
    sendStatus(conn, GetStatus())

    // Register a listener to push future updates
    id := AddListener(func(s Status) {
        sendStatus(conn, s)
    })
    defer RemoveListener(id)

    // Keep the connection open.
    buf := make([]byte, 128)
    for {
        _, err := conn.Read(buf)
        if err != nil {
            return
        }
        // (Optional) process client messages here
    }
}
```

-   On connect, we immediately sendStatus.
-   We AddListener so that each update is pushed to this connection.
-   We RemoveListener when the client disconnects.
-   We loop on conn.Read just to detect closure (you can extend this to handle client messages).

## Will it work?

In your main(), call StartServer() and then use UpdateStatus(...) to change the status. From a shell:

```bash
nc 127.0.0.1 4444
```

You should see the JSON status printed when you connect, and again whenever you call UpdateStatus.

And with that, we now have a simple status broadcaster in go.

If you have any questions, feel free to send an email to:  
📧 contacto@pedrofm.dev
