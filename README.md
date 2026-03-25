# 📘 React Query Learning Project – Notes

[**Live View of the Project**](https://tanstackquerypractice.netlify.app)

This project demonstrates different techniques and best practices using **TanStack Query (React Query)** along with helpful utilities like `react-intersection-observer`.

This Practice & Learn Project Covers:

- The way of fetching data using TanStack (React Query).
- Error and Loading state handling.
- Garbage Collection Time & Stale Time.
- Real-time Polling in React Query.
- Create Pagination in React using React Query.
- Perform CRUD Operations using `useMutation()` Hook.
- Synchronization of the URL Query Params and the current page using `useSearchParams()` Hook.
- Infinite Scrolling in React Query.
- Learn and Use `the-react-intersection-observer` library for Infinite Scrolling.

---

## 🔹 Fetching Data with TanStack Query

- **Hook Used:** `useQuery()`
- **Purpose:** Fetches data from an API and manages states like loading, success, and error automatically.
- **Key Parameters:**
  - `queryKey`: A unique identifier for the query (e.g., `["users"]`).
  - `queryFn`: A function that returns a promise to fetch data.
- **Returns:** `{ data, isLoading, isError, error }`.

---

## 🔹 Error and Loading State Handling

React Query automatically provides states:

- `isLoading` → `true` while the data is being fetched.
- `isError` → `true` if the request fails.
- `error` → Contains the error details.

These states are useful for displaying loading spinners and error messages in your UI.

---

## 🔹 Garbage Collection Time (GCT) & Stale Time

## 🔹 What is `staleTime`?

- **Definition:** The amount of time (in milliseconds) that fetched data is considered **fresh**.
- While data is *fresh*:
  - React Query **won’t refetch** on triggers like window focus or component remount.
- Once the `staleTime` expires:
  - Data becomes **stale**.
  - A refetch occurs the next time a trigger happens.

### ✅ Example

```js
useQuery({
  queryKey: ["user"],
  queryFn: fetchUser,
  staleTime: 10000, // data stays fresh for 10 seconds
});

- **`gcTime`:** The time (in milliseconds) before inactive query data is removed from the cache. The default is 5 minutes.

---

## 🔹 Real-time Polling

- **Definition:** Polling is the process of repeatedly fetching data from a server at a fixed interval.
- In React Query, this is achieved using the **`refetchInterval`** option in `useQuery`.

---

## 🔹 How It Works

- React Query automatically triggers the query function every **X milliseconds**.
- The interval runs continuously until the component unmounts or the option is disabled.
- Works independently of the `staleTime` setting (polling happens even if data is "fresh").

- **Example:**

    ```javascript
    useQuery(["users"], fetchUsers, { refetchInterval: 5000 })
    ```

    This automatically refetches the data every 5 seconds, which is great for live data like stock prices or notifications.

---

## 🔹 Pagination in React Query

- **Hook Used:** `useQuery()` or `useInfiniteQuery()`.
- **Pattern:**
  - Maintain `pageNumber` in state.
  - Pass it as part of the `queryKey`.
  - Fetch the API with a parameter like `?page=pageNumber`.
- **Benefit:** React Query caches data for each page, so switching pages is instant.

---

## 🔹 CRUD Operations with useMutation()

- **Hook Used:** `useMutation()`
- **Purpose:** Handles POST, PUT, PATCH, and DELETE requests.
- **Key Parameters:**
  - `mutationFn`: The function that performs the API request.
  - `onSuccess`: A callback to update the cache using `queryClient.invalidateQueries()`.
- **Example:** Adding a new user or deleting an item.

---

## 🔹 URL Query Params with useSearchParams()

- **Hook Used:** `useSearchParams()` from `react-router-dom`.
- **Purpose:** Synchronizes the current state (like `pageNumber`) with the browser URL.
- **Benefits:**
  - Creates bookmarkable and shareable links.
  - Enables browser navigation (back/forward) to work correctly.
- **Example:**

    ```javascript
    const [searchParams, setSearchParams] = useSearchParams();
    ```

---

## 🔹 Infinite Scrolling in React Query

- **Hook Used:** `useInfiniteQuery()`
- **Purpose:** Fetches the next set of data as the user scrolls down.
- **Key Parameters:**
  - `getNextPageParam(lastPage, allPages)` → Returns the next page number or cursor.
- **Returns:** `{ data, fetchNextPage, hasNextPage }`.

---

## 🔹 Using react-intersection-observer for Infinite Scroll

- **Hook Used:** `useInView()`
- **Purpose:** Detects when a specific element becomes visible in the viewport.
- **Usage:**

    ```javascript
    const { ref, inView } = useInView({ threshold: 0.1 });
    ```

- **Steps:**
    1. Attach the `ref` to a "loader" `div` at the bottom of your list.
    2. When `inView === true`, trigger `fetchNextPage()`.
- **`threshold`:** A value between 0 and 1 that determines how much of the element must be visible before the callback is triggered. A threshold of `0.1` means it will trigger when 10% of the element is visible.
