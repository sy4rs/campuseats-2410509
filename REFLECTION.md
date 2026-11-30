# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

-Imperative UI (plain DOM code) requires manually writing step-by-step instructions for the browser on how to manipulate and update specific DOM elements whenever state changes. Declarative UI (React) lets you describe what the UI should look like for a given state, leaving React to automatically update and render the actual DOM efficiently behind the scenes.

2. Why must a component name start with a capital letter?
- Thats because React can distinguish custom components from standard HTML tags like <div> or <button>. If a component starts with a lowercase letter, React treats it as an HTML element during JSX compilation, leading to errors or unexpected rendering.

3. What does a fragment <>...</> do, and why not just use a <div>?

-A Fragment (<>...</>) groups multiple JSX elements together without adding an unnecessary extra HTML node to the browser's DOM tree. Unlike wrapping elements in a <div>, using a Fragment keeps the HTML markup clean and avoids breaking CSS layouts like Flexbox or Grid.

4. Name one benefit of splitting the UI into small components.
-Splitting the UI into small, focused components improves code reusability across different parts of the application, while making individual pieces much easier to isolate, test, and maintain.


# Week 6 reflection


1. Explain step by step what happens from clicking Place order until the new order appears on the Orders page. Name the functions in your code that run, and explain why you never call `setOrders` yourself.

The handleSubmit() method in CheckoutForm.jsx is triggered when the Place order button is clicked. This method checks if the entered data is valid and then invokes onPlaceOrder(values). The handlePlaceOrder() method in CartPage.jsx takes the checkout data as a parameter and calls placeOrders(user, cart, details) in services/orders.js. The placeOrders() method arranges cart items based on the vendors and then creates separate order documents per vendor by using the Firestore writeBatch(). Once the write batch operation is completed, the cart gets empty and then the user is redirected to the Orders page. I have used the useMyOrders() custom hook to get all the orders of the user. This is done with the help of subscribeToMyOrders() that uses the Firestore onSnapshot() listener.

 2. Why is orders a top-level collection, and why does each order copy vendorName and each item's name and price instead of storing only IDs?

This orders collection is located at the root level as orders are individual entries and need to be queried independently of vendor and menu information. An order will have a studentUid entry, which will allow Firestore to fetch only the orders created by the logged-in student. An order will also save the vendorName as this allows to display the original name of the vendor despite any subsequent changes made to vendor’s information. Similarly, an order item will also save its name and price along with its item ID.

 3. Describe your personal feature, its Firestore path and fields, and which line of code reads its data.

My personal feature is Recently Viewed Vendors, which holds information about vendors viewed by each signed-in student. This data is kept in the Firestore path recent/{uid}. The document ID for this feature is the UID of a user registered on Firebase. Each document holds information about vendor IDs and their names in the vendors array as well as updatedAt. My feature has a maximum of five vendors. The newest vendor always goes first, and there are no duplicates. subscribeToRecentVendors() retrieves this data with the help of the onSnapshot() listener. It allows changing the data without reloading the page. The code for reading the vendor list is snapshot.data().vendors ?? [] from src/services/recent.js.