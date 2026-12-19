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


# Week 7

## 1. Explain one Firestore Security Rule line by line

The rule I chose is the order creation rule from my `firestore.rules`:

```javascript
allow create: if signedIn() &&
  request.resource.data.studentUid == request.auth.uid &&
  request.resource.data.status == 'Received' &&
  request.resource.data.vendorOwnerUid == vendorOwner(request.resource.data.vendorId);
```

This rule allows a signed-in student to create an order only when the `studentUid` matches their own Firebase Authentication UID. The `status` must be `Received` when the order is first created. The `vendorOwnerUid` must also match the actual owner of the selected vendor according to the vendor document in Firestore. These conditions prevent users from creating orders under another student's identity or assigning an order to an incorrect vendor owner. If any condition fails, Firestore rejects the request.

## 2. Who can read and write users, vendors, menu and orders?

For the `users` collection, users can read and update their own profiles, but they cannot change their own roles. Admins can read, update and delete user profiles, while new users can only create their own profiles with the student role. For the `vendors` collection, everyone can read approved vendors, while admins and the vendor owner have additional access; only admins or signed-in users applying for themselves can create vendor documents. For the `menu` collection, anyone can read menu items, but only the vendor owner or an admin can write, update or delete them. For the `orders` collection, students can read their own orders, vendor owners can read orders belonging to them, and admins can read all orders. Students can create their own orders and cancel eligible orders or change pickup times under the specified conditions, while vendor owners can update order statuses.

## 3. Why is hiding vendor buttons in React not enough?

Hiding vendor buttons in React is not enough because the frontend only controls what users can see on the screen. A student could still try to access Firestore directly or send requests without using the application's buttons. Firestore Security Rules provide server-side protection by checking the user's authentication, role, ownership and requested changes before allowing an operation. For example, only the actual vendor owner or an admin can modify menu items, so a student cannot change a menu price just by bypassing the React interface. This makes Firestore Security Rules an important part of protecting the CampusEats data.

# Week 8 Reflection

### 1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

I created three test files using Vitest and React Testing Library. The `validation.test.js` file checks whether checkout information is valid, whether missing fields are detected, and whether pickup times outside the allowed hours are rejected. It would catch bugs such as accepting incomplete checkout information or invalid pickup times. The `MenuItemCard.test.jsx` file checks whether menu item details are displayed correctly, whether the Add to Cart button works, and whether unavailable items have a disabled button. It would catch problems with menu item information or incorrect button behaviour. The `ProtectedRoute.test.jsx` file checks whether guests are redirected to the login page and authenticated users can access protected pages. It would catch authentication and access-control problems. All three test files passed, with a total of eight passing tests.

### 2. Your deployment: the steps you ran, your live URL, and one problem you hit with its fix.

I deployed CampusEats using Firebase Hosting. First, I logged in using Firebase CLI and selected my existing Firebase project, `campuseats-2410509`. I configured the public directory as `dist`, enabled the single-page application rewrite, and disabled automatic GitHub deployment. I also updated `firebase.json` to include the Firestore security rules configuration. After running `npm run build`, I deployed the application using `firebase deploy`. My live website is https://campuseats-2410509.web.app. During initialization, I initially selected the wrong options for SPA rewriting and GitHub deployment, so I cancelled the setup and initialized Hosting again with the correct settings.

### 3. One decision from Weeks 5–8 you would make differently now, and why.

One decision I would make differently is to organise and capture my project evidence earlier instead of waiting until the end of the development process. During the project, I focused mainly on completing the application features and making sure they worked correctly. As a result, I had to revisit earlier work to capture missing Firestore, order, and personal feature screenshots. If I could do it again, I would maintain an evidence checklist after completing each lab. This would make preparing the M2 report easier and reduce the risk of missing important documentation. I also learned that testing and documenting each feature throughout development are just as important as implementing the feature itself.