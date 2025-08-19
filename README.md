# 🛍️ AI Product Advisor App

## 📖 Introduction

This project is a **React Native (Expo)** application that helps users find relevant products from a catalog by entering natural language queries.

For example:
- “I need a door lock”
- “Looking for something to help with neck pain”

The app searches through the provided product catalog (`skus.json`), finds the best matches, and displays recommendations with short explanations.  
If no products are found, the app gracefully falls back to suggesting popular items so the user always sees results.

---

## 🏗️ Architecture

The app is structured around three core parts:

1. **Input Layer** → User enters a query in a text field.  
2. **Matching Engine** → The query is split into keywords and compared against product metadata (name, description, category). Products are scored and sorted.  
3. **Output Layer** → Results are displayed as reusable product cards with reasons. If no match is found, fallback recommendations are shown.

**Data Flow:**  
`User Query ➝ Matching Engine ➝ Recommendations State ➝ Product Cards in UI`

---

## 🎯 Approach

- **Keyword Scoring System**  
  Each product gets a score based on how many query words appear in its name/description/category.  

- **Always Return Something**  
  - If matches are found → show all of them.  
  - If no matches → show 3 fallback products with a message:  
    > No products found for your query. Showing popular items instead.  

- **Reusable Components**  
  All product displays are handled by a `ProductCard` component, keeping UI consistent and maintainable.  

- **Extensibility**  
  Current logic is local and efficient. Future work could extend it with **Generative AI** for semantic matching or explanations.

---

## 📂 File Structure

```text
/my-ai-advisor-app
│-- /src
│   │-- /components
│   │   └── ProductCard.js     # Reusable UI component
│   │
│   │-- AdvisorScreen.js       # Main screen: query input + results
│   │-- catalog.js             # Imports product catalog
│
│-- App.js                     # Root component
│-- skus.json                  # Provided product catalog
│-- README.md                  # Documentation
│-- package.json                # Dependencies
```

---

## 🚀 How It Works

1. User types a query.  
2. App runs `findMatchingProducts(query)` which:  
   - Scores products by keyword matches.  
   - Returns all relevant matches (not capped at 3).  
   - Falls back to 3 “popular” products if none match.  
3. Results are displayed as product cards, each showing:  
   - **Product name**  
   - **Brand**  
   - **Category**  
   - **Price**  
   - **Description**  
   - **Reason**  

---

## ✅ Example Queries

- **Query:** `"door lock"`  
  **Results:** Door Lock SE, Glass Door Lock (BLT), Cabinet Lock, Padlock  

- **Query:** `"massage"`  
  **Results:** Neck Massager, Massage Gun, Head Massager  

- **Query:** `"xyz123"`  
  **Results:**  
  > No products found for your query. Showing popular items instead.  

---

## 🌟 Future Improvements

- **Semantic Search** using embeddings (e.g., “shoulder ache” → “neck massager”)  
- **AI Reasoning** (Gemini/OpenAI) for natural language explanations  
- **Popularity Ranking** based on sales/usage data  
- **Category Filters** to refine results  

---

