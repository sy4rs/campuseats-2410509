# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s):None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s):None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 3
- Tool(s):Gemini
- What I asked for:I asked the gemini to fix my app.jsx component
- What I kept, changed or rejected, and why:it tell me im there are some line porblem which example there is a line where i double call maybe it got wrong frtom copy paste, then some function that i forgot to import it help me fix it.
- One thing the AI got wrong and how I fixed it: none

## Week 4
- Tool(s):Gemini and ChatGpt
- What I asked for: I asked the chatgpt and gemini to help me with the personal feature as my matric number end with 9 i should add rrecentlyviewed feature and ineed help to do that
- What I kept, changed or rejected, and why: 
-Chat gpt suggest me to use useState for the feature then I try to do it there are some error and then Ai fix them.
-There are also some adjustment since lab 4 ask to do react router i also ask Ai to help me configure my code since there are some error.
-Chat gpt also help me fix the problem where my orderpage did not update and it has been fixed. 

- One thing the AI got wrong and how I fixed it:none

## Week 5
- Tool(s):ChatGPT

- What I asked for:  
I asked ChatGPT to help me integrate Firebase Authentication into my CampusEats project. I needed help setting up Firebase, creating the AuthProvider and useAuth hook, implementing registration and login pages, handling authentication errors, protecting the Cart and Orders pages, and updating the Header to display the signed-in user's information. I also asked for help upgrading my Recently Viewed Vendors feature to follow the Week 5 requirement for user-specific storage.

- What I kept, changed or rejected, and why:
I kept the suggested Firebase Authentication structure, including AuthProvider, AuthContext, useAuth and ProtectedRoute, because it helped organise authentication across the application. I also used the suggested login, registration and logout implementations. For my personal feature, I kept my existing Recently Viewed Vendors implementation and adapted its local storage key to be specific to each signed-in user. I also used the suggested navigation troubleshooting approach to fix the All Vendors button.

- One thing the AI got wrong and how I fixed it: 
ChatGPT initially treated my Recently Viewed Vendors feature as something that needed to be implemented and tested again. However, my earlier project already contained the basic feature. I asked ChatGPT to check my uploaded ZIP file again, and it identified that the existing implementation was already working. We then focused only on the additional Week 5 requirement of storing recently viewed vendors separately for each user.

## Week 6
- Tool(s):ChatGPT

- What I asked for:
I asked ChatGPT to help me work with Firestore for my CampusEats project. I needed help understanding and managing vendor documents, menu subcollections and order documents. I also asked for guidance on checking Firestore data and testing security rules to make sure users could only access the data they were allowed to access. I also needed help with my Recently Viewed Vendors feature and its Firestore data.

- What I kept, changed or rejected, and why:
I kept the explanations and step-by-step guidance for navigating Firestore collections and documents because they helped me understand how CampusEats stores vendor, menu, order and recently viewed data. I also used the guidance to inspect my Firestore documents and check whether the data matched what was displayed in the application. I followed the security rules testing guidance to understand how to check allowed and denied access.

- One thing the AI got wrong and how I fixed it:
Some of the initial guidance needed to be checked against my actual Firestore structure. I inspected my existing collections and documents in Firebase Console and followed the structure already used by my project instead of blindly applying suggestions that did not match it.

## Week 7
- Tool(s):ChatGPT

- What I asked for:
I asked ChatGPT to help me implement the Week 7 CampusEats features. These included user profiles and roles, vendor applications, admin approval, vendor dashboards, menu management, order management and Firestore Security Rules. I also needed help connecting these features with my existing Firebase Authentication and Firestore implementation. I asked for help setting up different test accounts to check the student, vendor and admin roles.

- What I kept, changed or rejected, and why:
I kept the suggested implementation for user profiles, role-based routing, vendor applications and admin approval. I also used the suggested vendor dashboard and menu management structure to allow vendors to manage their shops and menu items. For order management, I kept the implementation that allowed vendors to view incoming orders and update their status. I also added Firestore Security Rules to control access based on user roles and ownership. I adjusted the vendor ownership information in Firestore so my second test account could manage its assigned shop while my main account remained an admin.

- One thing the AI got wrong and how I fixed it:
ChatGPT's initial troubleshooting did not immediately identify that the vendor dashboard issue was caused by the shop's ownerUid not matching the second test account's Firebase Authentication UID. I checked the vendor document in Firestore and corrected the ownerUid to match the second account. After that, the vendor dashboard displayed the correct shop.

## Week 8
- Tool(s):ChatGPT

- What I asked for:
I asked ChatGPT to help me complete the Week 8 performance, testing and Firebase Hosting tasks for CampusEats. I needed help using React.memo, useCallback and useMemo, lazy loading pages with React.lazy and Suspense, setting up Vitest and React Testing Library, writing tests for checkout validation, MenuItemCard and ProtectedRoute, and deploying my application using Firebase Hosting. I also asked for help preparing the required M2 screenshots and reflection answers.

- What I kept, changed or rejected, and why:
I kept the suggested performance improvements because they helped reduce unnecessary component rendering and split some pages into separate loading chunks. I used Vitest and React Testing Library to create three test files covering checkout validation, menu item behaviour and protected routes. I also followed the Firebase Hosting setup guidance, using the dist folder as the public directory and enabling the single-page application rewrite. I updated firebase.json to include my Firestore security rules configuration. I kept the final deployment at https://campuseats-2410509.web.app.

- One thing the AI got wrong and how I fixed it:
During the checkout validation testing exercise, ChatGPT initially confused the pickup time values I needed to change for the intentional bug demonstration. I decided to stop that exercise and restore the original validation rule instead of keeping the temporary change. I then ran the test suite again and confirmed that all three test files and eight tests passed.