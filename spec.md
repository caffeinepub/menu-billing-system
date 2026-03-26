# Menu Billing System

## Current State
New project. No existing application.

## Requested Changes (Diff)

### Add
- Menu management: add items with name and price (₹)
- Menu list display with selection
- Quantity input to add selected menu item to bill
- Bill list showing item x qty = ₹amount
- Generate Receipt button showing formatted receipt with date, line items, and total
- Clear All button to reset everything

### Modify
N/A

### Remove
N/A

## Implementation Plan
- Pure frontend React app (no backend persistence needed, session state only)
- State: menu items array, bill items array, total
- Three sections: Add Item form, Menu list + Add to Bill, Bill list + Receipt
- Receipt displayed as formatted text block
- All state in React useState
