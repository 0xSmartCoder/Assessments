# Assessment Task Implementation

## Overview

This project contains the completed assessment work for the frontend, backend authentication, and blockchain API tasks.

Implemented areas:

* Navigation bar alignment fix
* Enhanced login/signup UI
* Email/password login operation
* Backend login API with validation, bcrypt password comparison, JWT token generation, and error handling
* Smart contract integration API using a Next.js serverless route and Ethers.js

---

## Environment

```bash
Node.js: 22.0.0
```

Install dependencies:

```bash
npm install
```

Start project:

```bash
npm start
```

---

## 1. Navigation Bar Fix

### Task

Fix the top navigation tabs because the menu items were visually misaligned and unbalanced.

### Implementation

The navigation layout was updated so menu items are properly aligned and consistently spaced.

Changes included:

* Center-aligned navigation elements
* Fixed dropdown/menu item display issue
* Ensured menu items render as block-level elements instead of inline text
* Improved spacing between navigation items
* Preserved responsive behavior across screen sizes

### Result

The navigation now displays menu items in a cleaner, balanced layout with proper alignment and spacing.

---

## 2. Authentication UI Enhancement

### Location

```bash
/src/components/auth/
```

### Implementation

A new authentication UI was created with login/signup mode support.

Features implemented:

* Login/signup toggle
* Real-time form validation using `react-hook-form`
* Password strength indicator
* Loading state during form submission
* Remember me functionality
* Google/GitHub social login placeholders
* Success confirmation after submit
* Error styling for invalid fields
* ARIA labels for accessibility
* Keyboard-friendly focus states
* Responsive Tailwind-based layout

### Validation

The form validates:

* Required email
* Valid email format
* Required password
* Minimum password length
* Signup name length

### Password Strength

The password strength indicator checks:

* Minimum length
* Uppercase letters
* Lowercase letters
* Numbers
* Special characters

Strength levels:

* Weak
* Medium
* Strong

---

## 3. Email/Password Login Operation

### Location

```bash
/src/components/login/index.tsx
```

### Frontend Implementation

The existing login modal was extended to support email/password login.

Implemented frontend behavior:

* Email/password input fields
* Submit handler with API request
* Loading state while request is pending
* Error message display
* JWT token storage in `localStorage`
* User object storage in `localStorage`
* Closes login modal after successful login

API request:

```ts
fetch('http://localhost:4000/api/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
});
```

### Backend Implementation

A login route was added using Express.

Implemented backend behavior:

* Validates required email/password fields
* Finds user by email
* Compares password using `bcryptjs`
* Generates JWT token using `jsonwebtoken`
* Returns user data and token on success
* Returns proper error responses for invalid input, missing user, invalid password, and server errors

### Database Note

The assessment mentions PostgreSQL, but the provided codebase is built around Mongoose/MongoDB, including existing models and database connection files.

For consistency with the existing project architecture, the login operation was implemented using the existing Mongoose/MongoDB setup.

A valid database connection string must be provided through environment variables to test authentication end-to-end.

Required environment variables:

```env
MONGO_URI=your_database_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=1d
```

---

## 4. Smart Contract API Integration

### Location

```bash
/src/app/api/contract-info/route.js
```

### Task

Create a new backend API that integrates with a smart contract and fetches information from an EVM chain.

### Implementation

A Next.js serverless API route was added to fetch data from a smart contract deployed on Sepolia.

Technology used:

* Next.js API route
* Ethers.js
* Sepolia public RPC
* Smart contract ABI
* Read-only smart contract call

API endpoint:

```bash
GET /api/contract-info
```

The API creates a provider and contract instance, then calls:

```js
contract.getListing(1)
```

Returned fields:

* `nftContract`
* `seller`
* `price`
* `tokenId`
* `active`
* `auction`
* `auctionEndTime`

BigInt values are converted to strings before returning JSON.

Example response:

```json
{
  "listing": {
    "nftContract": "0x...",
    "seller": "0x...",
    "price": "1000000000000000000",
    "tokenId": "1",
    "active": true,
    "auction": false,
    "auctionEndTime": "0"
  }
}
```

---

## Testing Approach

### Frontend Testing

* Verified navigation alignment visually on different screen widths
* Tested login/signup toggle behavior
* Tested form validation errors
* Tested password strength indicator
* Tested loading and success states
* Tested keyboard focus states and ARIA labels

### Backend Testing

Tested login API with:

* Missing email/password
* Non-existing user
* Invalid password
* Successful login flow
* Server/database error handling

Example request:

```bash
curl.exe -X POST "http://localhost:4000/api/login" -H "Content-Type: application/json" -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

### Blockchain API Testing

Tested smart contract API using:

```bash
curl http://localhost:3002/api/contract-info
```

Confirmed:

* API route compiles
* Contract instance is created
* Smart contract getter is called
* BigInt values are serialized safely
* API returns JSON response

---

## Design Decisions

The authentication UI was designed to be clean, simple, and consistent with the existing dark Web3-style interface. Tailwind CSS was used because the project already uses utility-based styling.

The login/signup component uses React hooks and `react-hook-form` to keep form state and validation maintainable. Focus states, ARIA labels, error messages, and responsive layout were added to improve accessibility and user experience.

For backend login, the implementation follows the existing project structure instead of introducing a separate PostgreSQL setup, because the codebase already contains Mongoose models and MongoDB connection logic.

For the blockchain task, a read-only smart contract API was implemented using Ethers.js and a Sepolia RPC endpoint to demonstrate backend-to-chain integration safely without requiring private keys.

---

## Completed Deliverables

* Fixed navigation bar layout
* Enhanced login/signup component
* Email/password login operation
* Backend login route
* Smart contract API integration
* Error handling
* Loading states
* Accessibility improvements
* Responsive UI improvements
