# Loan Origination System - UI Screen Designs

## 1. Login Screen

### Design Description
Modern, clean login interface with gradient background and centered card layout.

### Visual Elements
- **Header**: "Loan Origination System" with subtitle "Employee Login"
- **PIN Input**: Large, centered 4-digit input field with letter spacing
- **Submit Button**: Gradient purple button with hover effects
- **Test Hint**: Small text showing test PINs

### Color Scheme
- Primary Gradient: #667eea → #764ba2
- Background: Linear gradient with purple tones
- White card with shadow for contrast

### User Flow
1. Employee enters 4-digit PIN
2. System validates PIN against database
3. On success: Navigate to Customer Search
4. On failure: Display error message

---

## 2. Customer Search Screen

### Design Description
Dashboard-style interface with welcome message and search functionality.

### Visual Elements
- **Header Section**:
  - Welcome message with employee name
  - Logout button (top-right)
  
- **Search Card**:
  - Three input fields in a row: First Name, Last Name, Date of Birth
  - Two action buttons: "Search Customer" and "Add New Customer"

- **Results Section**:
  - Result count display
  - Customer cards with:
    - Customer name (large, bold)
    - Date of birth
    - Email address
    - Phone number
    - "View Details →" link
  - Empty state with "Add New Customer" button if no results

### Color Scheme
- White cards on light gray background
- Purple accents for interactive elements
- Hover effects with purple shadows

### User Flow
1. Employee searches by name and/or DOB
2. System displays matching customers
3. Employee selects customer → Navigate to Loan History
4. Or clicks "Add New Customer" → Navigate to Customer Form

---

## 3. Customer Form Screen

### Design Description
Clean form layout with validation indicators and clear field labels.

### Visual Elements
- **Header**: "Add New Customer" with subtitle
- **Form Fields** (2-column grid):
  - First Name * (Required)
  - Last Name * (Required)
  - Date of Birth * (Required)
  - Phone Number * (Required)
  - Email Address * (Full width, Required)
  - Address * (Full width, textarea, Required)

- **Validation**:
  - Red border for invalid fields
  - Email format validation
  - Required field indicators (*)

- **Action Buttons**:
  - Cancel (gray)
  - Save & Continue (purple gradient, disabled until valid)

### Color Scheme
- White form card on gray background
- Purple borders on focus
- Gray borders default
- Purple gradient submit button

### User Flow
1. Employee fills in customer details
2. Real-time validation on each field
3. Submit button enables when all fields valid
4. On save: Navigate to Employment Form

---

## 4. Employment Form Screen

### Design Description
Streamlined form for capturing employment information.

### Visual Elements
- **Header**: "Employment Details" with subtitle
- **Form Fields**:
  - Company Name * (Full width)
  - Monthly Net Income * (With $ prefix)
  - Last Salary Date * (Date picker)

- **Currency Input**:
  - Dollar sign prefix
  - Decimal number formatting
  - Large, easy-to-read input

- **Action Buttons**:
  - Cancel (gray)
  - Continue to Loan Application (purple gradient)

### Color Scheme
- Consistent with Customer Form
- Purple accents
- White card layout

### User Flow
1. Employee enters employment details
2. Net income validated (must be > 0)
3. On continue: Navigate to Loan Application with net income

---

## 5. Loan Application Screen

### Design Description
Calculation-focused interface with visual summary and editable loan amount.

### Visual Elements
- **Header**: "Loan Application" with subtitle

- **Calculation Summary Card** (Highlighted):
  - Monthly Net Income: $X,XXX.XX
  - **Suggested Loan Amount: $X,XXX.XX** (Larger, purple, highlighted)
  - Maximum Allowed: $X,XXX.XX

- **Loan Form**:
  - Requested Loan Amount * (Editable, $ prefix)
  - Helper text: "Cannot exceed $X,XXX.XX"
  - Notes (Optional, textarea)

- **Action Buttons**:
  - Cancel (gray)
  - Submit Loan Application (purple gradient)

### Color Scheme
- Light purple background for calculation summary
- White input fields
- Purple gradient for primary action

### User Flow
1. System calculates suggested amount (Net Income / 3)
2. System calculates max allowed (Net Income / 2)
3. Employee can modify loan amount
4. Validation prevents exceeding maximum
5. On submit: Save loan and navigate to Loan History

---

## 6. Loan History Screen

### Design Description
Comprehensive dashboard showing customer information, employment history, and loan history.

### Visual Elements

- **Header Section** (White card):
  - "Customer Loan History" title
  - Customer name (large, purple)
  - Contact information (email, phone, DOB)
  - Action buttons:
    - "← Back to Search" (gray)
    - "Apply for New Loan" (purple gradient)

- **Employment History Section** (White card):
  - "Employment History" heading
  - Employment cards showing:
    - Company name
    - Net income ($/month)
    - Last salary date
    - "Active" badge (green) for current employment

- **Loan History Section** (White card):
  - "Loan History (X)" heading with count
  - Loan cards displaying:
    - Loan ID and status badge
    - Application date
    - Loan amount (large)
    - Suggested and max amounts
    - Net income at time of application
    - Notes (if any)

- **Status Badges**:
  - Pending (yellow)
  - Approved (green)
  - Rejected (red)
  - Disbursed (blue)

### Color Scheme
- White cards on light gray background
- Status-specific colors for badges
- Purple accents for active elements
- Green highlight for active employment

### User Flow
1. System loads customer's complete history
2. Employee reviews past loans and employment
3. Employee can:
   - Apply for new loan → Navigate to Loan Application
   - Go back to search → Navigate to Customer Search

---

## Design System

### Typography
- **Headers**: 28-32px, Bold
- **Subheaders**: 20-24px, Semi-bold
- **Body Text**: 14-16px, Regular
- **Small Text**: 12-14px, Regular

### Spacing
- **Card Padding**: 30-40px
- **Form Field Spacing**: 20px vertical gap
- **Section Margins**: 30px between cards

### Buttons
- **Primary**: Purple gradient, white text, 12px padding, 6px border radius
- **Secondary**: Gray, white text, same dimensions
- **Hover Effects**: Lift up 2px, add shadow

### Form Inputs
- **Height**: 44px (minimum for touch targets)
- **Border**: 2px solid
- **Border Radius**: 6px
- **Focus State**: Purple border
- **Error State**: Red border

### Cards
- **Background**: White
- **Border Radius**: 12px
- **Shadow**: 0 2px 10px rgba(0,0,0,0.1)
- **Hover Shadow**: 0 4px 12px rgba(102,126,234,0.2)

### Responsive Breakpoints
- **Desktop**: > 1024px (multi-column layouts)
- **Tablet**: 768px - 1024px (2 columns)
- **Mobile**: < 768px (single column)

---

## Accessibility Features

1. **Color Contrast**: WCAG AA compliant
2. **Focus Indicators**: Clear purple outline on focus
3. **Form Labels**: All inputs have associated labels
4. **Error Messages**: Clear, descriptive error text
5. **Button States**: Disabled state clearly indicated
6. **Touch Targets**: Minimum 44px height for mobile

---

## Animation & Transitions

1. **Page Transitions**: Smooth fade-in on route change
2. **Button Hover**: 0.3s ease transform and shadow
3. **Input Focus**: 0.3s border color transition
4. **Card Hover**: 0.3s lift and shadow transition
5. **Loading States**: Spinner or skeleton screens

---

## Mobile Optimizations

1. **Stack Forms**: Single column layout on mobile
2. **Larger Touch Targets**: 48px minimum on mobile
3. **Simplified Navigation**: Hamburger menu if needed
4. **Optimized Tables**: Horizontal scroll or card view
5. **Bottom Action Bar**: Fixed buttons at bottom on mobile
