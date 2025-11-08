# Digital Footprint Visualizer - User Guide

Welcome to your guide for the Digital Footprint Visualizer! This extension was built to help you see and understand the hidden connections your browser makes to other websites. This guide will walk you through its main features.

## How It Works: A Simple Overview

Have you ever wondered what happens in the background when you visit a website? This extension watches for connections made to other sites (known as third-party requests) and shows them to you.

Here is a simple diagram of how the extension works:

```mermaid
graph TD;
    A[You visit a website] --> B{Extension detects<br>third-party connections};
    B --> C[Connections are shown<br>in the Network Visualizer];
    B --> D[Data is saved locally<br>to your Privacy Dashboard];
    subgraph You Take Action
        E[You can block any<br>connection using the<br>Blocking Controls];
    end
    C --> E;
    D --> E;
```
*(This diagram shows the flow from visiting a site to seeing the data and blocking connections.)*

---

## 1. The Network Visualization: Seeing Your Connections

When you click the extension icon in your browser toolbar, a window pops up showing a "spider web" of connections.

-   **Circles (Nodes):** Each circle represents a website or a service. The one in the center is the site you are currently visiting. The circles around it are the "third-party" sites it's connecting to.
-   **Lines (Edges):** The lines show the connections between the websites.
-   **Colors:** The colors help you understand the purpose of each connection. For example, red might be for advertising trackers, yellow for website analytics, and so on. The AI classifier works in the background to figure this out for you.

This view gives you a real-time look at your digital footprint on that specific site.

---

## 2. The Privacy Dashboard: Understanding Your History

The dashboard gives you a long-term view of your online activity. You can open it from the main popup window.

Here’s what you’ll find:

-   **Privacy Statistics:** See at a glance which trackers are most common, how many connections have been made, and which sites are the most "chatty."
-   **History:** A log of the connections your browser has made over time. This helps you spot patterns and understand which sites track you the most across the web.

All of this data is stored **only on your computer**.

---

## 3. Taking Control: Blocking Unwanted Connections

Seeing the connections is the first step. Taking control is the next. Our extension lets you block any domain you don't want your browser to connect to.

-   **How to Block:** You can click on any circle (domain) in the Network Visualization or find it in the Dashboard list. You will see an option to "Block" it.
-   **What Happens:** Once a domain is blocked, your browser will no longer be able to send or receive data from it across all websites you visit. This can stop trackers and may even make websites load faster.

You can unblock any domain at any time from the dashboard's "Blocking Controls" section.

---

## Helpful Resources

To learn more about the concepts behind this extension, you can check out these external links:

-   **What is a third-party tracker?**
    -   [An article from the Mozilla Foundation (creators of Firefox)](https://blog.mozilla.org/en/internet-culture/what-is-a-tracker/)
-   **Learn more about digital privacy:**
    -   [The Electronic Frontier Foundation (EFF)'s Surveillance Self-Defense Guide](https://ssd.eff.org/)

We hope this guide helps you take control of your digital footprint!
