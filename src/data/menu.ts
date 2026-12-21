// Savoury restaurant menu, from the client's menu sheet (21 Dec 2026).
// Prices in rupees, exclusive of GST. Edit here to change the menu.

export type MenuItem = [name: string, description: string, price: string];
export type Menu = { id: string; title: string; hours: string; sections: { title: string; items: MenuItem[] }[] };

export const menuNote = "Every dish is freshly prepared to order (15 to 25 minutes). All prices are in rupees and exclusive of GST.";

export const menus: Menu[] = [
  {
    "id": "breakfast",
    "title": "Breakfast",
    "hours": "8:00 AM – 10:00 AM",
    "sections": [
      {
        "title": "North Indian & Continental Breakfast",
        "items": [
          [
            "Puri Bhaji",
            "Beetroot puri or palak puri; served with bhaji.",
            "200"
          ],
          [
            "Choice of Paratha (2 pcs)",
            "Aloo, gobi, mix, or onion paratha; served with curd and pickle.",
            "150"
          ],
          [
            "Chana Bhatura (2 pcs)",
            "White chana masala prepared with Indian spices and gravy; served with 2 bhaturas topped with onion rings.",
            "200"
          ],
          [
            "Choice of Egg",
            "Egg omelette, boiled egg, egg bhurji, or bread omelette.",
            "100"
          ],
          [
            "Choice of Cereal",
            "Chocolate flakes, corn flakes, or muesli; served with hot or cold milk.",
            "150"
          ],
          [
            "Choice of Toast (4 pcs)",
            "Bread butter toast, cheese chilli toast, or baked bean toast.",
            "150"
          ]
        ]
      },
      {
        "title": "South Indian Breakfast",
        "items": [
          [
            "Dosa – Plain / Masala",
            "South Indian dosa, made in-house; served with sambar and chutney.",
            "150 / 200"
          ],
          [
            "Idli – Plain / Masala / Rava",
            "Classic steamed South Indian idlis.",
            "140"
          ],
          [
            "Breakfast Combo",
            "2 pcs idli + 1 vada, served with sambar and chutney.",
            "200"
          ],
          [
            "Thatte Idli (2 pcs) with Chicken Curry",
            "Soft thatte idlis served with flavourful chicken curry.",
            "380"
          ],
          [
            "Kadubu with Sambar (4 pcs)",
            "Served with chutney.",
            "240"
          ],
          [
            "Upma with Sambar & Chutney",
            "Traditional savoury semolina upma.",
            "150"
          ],
          [
            "Puliogare with Chutney",
            "Tangy spiced tamarind rice served with chutney.",
            "180"
          ],
          [
            "Lemon Rice with Chutney",
            "Tempered lemon rice served with chutney.",
            "150"
          ]
        ]
      },
      {
        "title": "Hot & Cold Beverages",
        "items": [
          [
            "Black Tea",
            "",
            "50"
          ],
          [
            "Green Tea",
            "",
            "80"
          ],
          [
            "Black Coffee",
            "",
            "40"
          ],
          [
            "Hot Chocolate",
            "Prepared with hot milk and chocolate powder; served with cream.",
            "200"
          ],
          [
            "Milk Tea",
            "",
            "100"
          ],
          [
            "Milk Coffee",
            "",
            "120"
          ],
          [
            "Fresh Juice – Choice of",
            "Orange, watermelon, pineapple, or mosambi; served by the glass.",
            "180"
          ],
          [
            "Hot Milk (1 glass)",
            "Served hot in a glass.",
            "100"
          ]
        ]
      },
      {
        "title": "Fruits & Extras",
        "items": [
          [
            "Choice of Cut Fruits",
            "Mixed fruit plate: banana, apple, melon, papaya, and pineapple.",
            "250"
          ],
          [
            "Chicken Sausage",
            "",
            "250"
          ]
        ]
      }
    ]
  },
  {
    "id": "lunch-dinner",
    "title": "Lunch & Dinner",
    "hours": "Lunch 12:30 PM – 3:00 PM · Dinner 7:00 PM – 10:15 PM",
    "sections": [
      {
        "title": "Green Gallery (Salads)",
        "items": [
          [
            "Green Salad",
            "Freshly cut cucumber, carrot, onion, and tomato topped with green chilli and lemon.",
            "200"
          ],
          [
            "Sprouts Salad",
            "Soaked green moong dal mixed with chopped tomato, onion, chaat masala, and fresh lemon.",
            "250"
          ],
          [
            "Fresh Greek Salad",
            "Fresh green lettuce, cherry tomato, potato, olives, and paneer.",
            "300"
          ],
          [
            "Malai Chicken Broccoli Salad",
            "Boiled broccoli and chicken tossed with dry fruits, sunflower seeds, olives, salt, and pepper.",
            "350"
          ],
          [
            "Angara Chicken Salad",
            "Boneless chicken marinated in Indian spices, roasted in tandoor, mixed with chopped onion, tomato, and lemon juice.",
            "330"
          ]
        ]
      },
      {
        "title": "Choice of Raita",
        "items": [
          [
            "Mix Raita",
            "Whipped curd mixed with assorted fresh vegetables, topped with roasted jeera and chilli.",
            "170"
          ],
          [
            "Cucumber Raita",
            "Grated cucumber blended with curd, topped with roasted jeera and chilli.",
            "150"
          ],
          [
            "Onion Raita",
            "Finely chopped onion mixed with curd, topped with roasted jeera powder.",
            "150"
          ],
          [
            "Beetroot Raita",
            "Boiled beetroot blended with curd, topped with chilli powder.",
            "170"
          ],
          [
            "Apple Walnut Raita",
            "Chopped apple and crushed walnuts in creamy curd, topped with jeera.",
            "250"
          ]
        ]
      },
      {
        "title": "Chaat Corner",
        "items": [
          [
            "Palak Patta Chaat",
            "Crispy spinach leaves dipped in spiced gram flour batter, deep-fried and topped with three types of chutney.",
            "280"
          ],
          [
            "Kale Leaf Chaat",
            "Crispy kale leaves marinated in Indian spices, batter-fried and topped with tangy chutneys.",
            "380"
          ],
          [
            "Shakarkandi Ki Chaat",
            "Boiled sweet potato finished in the tandoor, tossed with chutney and topped with sev and pomegranate.",
            "320"
          ],
          [
            "Pani Puri (6 Pcs)",
            "Crisp hollow puris served with tangy spiced mint water and sweet tamarind chutney.",
            "300"
          ],
          [
            "Corn Chaat",
            "Steamed sweet corn tossed with chopped onion, tomato, chaat masala, and fresh lemon.",
            "280"
          ],
          [
            "Dahi Puri",
            "Crisp puris stuffed with mashed potato, dressed with sweetened curd, chutneys, sev, and pomegranate.",
            "280"
          ]
        ]
      },
      {
        "title": "Chinese Corner – Veg Soups",
        "items": [
          [
            "Veg Wonton Soup",
            "Vegetable-stuffed wontons simmered in clear vegetable stock seasoned with salt and pepper.",
            "180"
          ],
          [
            "Lemon Coriander Soup",
            "Clear vegetable broth infused with fresh green coriander and a zesty touch of lemon juice.",
            "150"
          ],
          [
            "Veg Manchow Soup",
            "Tossed mixed vegetables simmered in vegetable stock with soy sauce and spices.",
            "170"
          ]
        ]
      },
      {
        "title": "Chinese Corner – Non-Veg Soups",
        "items": [
          [
            "Chicken Wonton Soup",
            "Minced chicken wontons served in seasoned chicken stock with salt and pepper.",
            "200"
          ],
          [
            "Chicken Lemon Coriander Soup",
            "Chicken stock with minced chicken, fresh coriander, and a refreshing squeeze of lemon juice.",
            "180"
          ],
          [
            "Chicken Manchow Soup",
            "Minced chicken and vegetables in a savory soy-spiced broth topped with egg.",
            "200"
          ]
        ]
      },
      {
        "title": "Chinese Corner – Veg Starters",
        "items": [
          [
            "Choice of Chilli (Paneer / Mushroom)",
            "Tossed with chopped chilli, ginger, and your choice of spicy chilli sauce.",
            "380"
          ],
          [
            "Korean Style Paneer",
            "Diced paneer tossed with lemongrass seasoning and savory Korean chili paste.",
            "450"
          ],
          [
            "Hot Basil Paneer",
            "Diced paneer tossed in aromatic basil paste with Thai ginger and red chilli sauce.",
            "470"
          ],
          [
            "Mushroom Cheese Balls with Butter Garlic Sauce",
            "Seasoned minced mushroom and cheese balls deep-fried and tossed in butter garlic sauce.",
            "450"
          ],
          [
            "Choice of Manchurian (Gobi / Veg Manchurian)",
            "Crispy cauliflower or vegetable dumplings tossed with ginger, garlic, chilli, and Schezwan Manchurian gravy.",
            "380"
          ],
          [
            "Rice Paper Roll (Steamed / Deep-Fried)",
            "Delicate rice paper sheets filled with seasoned sautéed vegetables, served with hot garlic sauce.",
            "360"
          ],
          [
            "Veg Spring Roll",
            "Crispy golden spring rolls stuffed with seasoned vegetables, served with hot garlic sauce.",
            "340"
          ]
        ]
      },
      {
        "title": "Chinese Corner – Non-Veg Starters",
        "items": [
          [
            "Vietnamese Lemongrass Chicken",
            "Crispy fried chicken tossed with chopped ginger, lemongrass, fish sauce, and spring onion.",
            "520"
          ],
          [
            "Chicken 65",
            "Deep-fried boneless chicken tossed with ginger, garlic, and tempered hung curd, served hot.",
            "480"
          ],
          [
            "Choice of Chilli (Chicken / Prawns / Fish)",
            "Crispy fried protein tossed with chopped chilli, ginger, and spicy Schezwan sauce.",
            "500"
          ],
          [
            "Sweet & Spicy Wings (6 Pcs)",
            "Crispy chicken wings tossed with ginger, garlic, and a sweet-and-spicy glaze.",
            "480"
          ],
          [
            "Chicken Lollipop (6 Pcs)",
            "Frenched chicken wings deep-fried and tossed with ginger, garlic, and hot garlic sauce.",
            "480"
          ],
          [
            "Hot Basil Chicken",
            "Diced chicken tossed in fragrant basil paste with Thai ginger and spicy sauce.",
            "520"
          ],
          [
            "Vietnamese Caramel Ginger Chicken",
            "Diced chicken tossed with spicy chilli, pepper, ginger, garlic, caramelized brown sugar, and spring onion.",
            "500"
          ]
        ]
      },
      {
        "title": "Dim Sum",
        "items": [
          [
            "Veg Dim Sum (6 Pcs)",
            "Steamed dumplings filled with finely chopped seasoned vegetables.",
            "300"
          ],
          [
            "Paneer Momo (6 Pcs)",
            "Steamed dumplings stuffed with spiced crumbled paneer.",
            "330"
          ],
          [
            "Chicken Dim Sum (6 Pcs)",
            "Steamed dumplings filled with juicy minced chicken.",
            "350"
          ],
          [
            "Chicken Sui Mai (6 Pcs)",
            "Open-topped steamed dumplings filled with seasoned minced chicken.",
            "350"
          ]
        ]
      },
      {
        "title": "Rice, Noodles & Combos",
        "items": [
          [
            "Veg Hakka Noodles",
            "Wok-tossed noodles with crisp mixed vegetables and light seasoning.",
            "300"
          ],
          [
            "Chilli Garlic Noodles",
            "Wok-tossed noodles with vegetables, roasted garlic, red chillies, and spring onion.",
            "330"
          ],
          [
            "Chicken Hakka Noodles",
            "Wok-tossed noodles with shredded chicken, egg, and mixed vegetables.",
            "370"
          ],
          [
            "Chicken Schezwan Noodles",
            "Wok-tossed noodles with chicken, egg, and vegetables in spicy Schezwan sauce.",
            "390"
          ],
          [
            "Paneer Manchurian Gravy with Fried Rice",
            "Crispy paneer in ginger-garlic chilli Manchurian gravy, served with fried rice and salad.",
            "450"
          ],
          [
            "Hunan Chicken Gravy with Schezwan Fried Rice",
            "Crispy chicken tossed in hot chilli Hunan sauce, served with Schezwan fried rice and salad.",
            "490"
          ],
          [
            "Veg Fried Rice",
            "Wok-tossed aromatic rice with finely diced mixed vegetables.",
            "250"
          ],
          [
            "Egg Fried Rice",
            "Wok-tossed rice scrambled with eggs and light seasoning.",
            "300"
          ],
          [
            "Chicken Fried Rice",
            "Wok-tossed rice with diced chicken, egg, and seasoning.",
            "350"
          ]
        ]
      },
      {
        "title": "Continental Cuisine – Veg Soup",
        "items": [
          [
            "Almond Broccoli Soup",
            "Creamy puréed soup of sautéed broccoli and almonds simmered in vegetable stock, topped with toasted almonds.",
            "250"
          ]
        ]
      },
      {
        "title": "Continental Cuisine – Veg Starters",
        "items": [
          [
            "Crispy Paneer Fingers",
            "Paneer strips coated in seasoned breadcrumbs, deep-fried and served with creamy dill sauce.",
            "460"
          ],
          [
            "Corn Cheese Balls",
            "Crispy golden balls stuffed with sweet corn, paneer, potato, and herbs, served with dipping sauce.",
            "390"
          ],
          [
            "Grilled Sautéed Vegetables",
            "Assorted seasonal vegetables sautéed with butter, garlic, and cracked pepper, served hot.",
            "300"
          ],
          [
            "Veg Nacho Chips",
            "Crisp tortilla chips loaded with paneer, tangy salsa, warm cheese sauce, and avocado.",
            "450"
          ],
          [
            "Avocado Paneer Bread Coin",
            "Crisp bread coins dressed with creamy avocado, topped with seasoned paneer, black pepper, and melted cheese.",
            "420"
          ],
          [
            "Veg Spider",
            "Sautéed vegetables and seasoned mashed potato coated in crispy noodles and deep-fried.",
            "400"
          ],
          [
            "French Fries",
            "Golden crispy potato fries served with your choice of Peri-Peri seasoning, salted, or plain.",
            "300"
          ]
        ]
      },
      {
        "title": "Continental Cuisine – Non-Veg Starters",
        "items": [
          [
            "Mini Shrimp and Avocado Toast",
            "Toasted artisan bread topped with creamy avocado and seasoned mini shrimp.",
            "550"
          ],
          [
            "Grilled Chicken with Mashed Potato & Sautéed Veg",
            "Herb-and-pepper seasoned grilled chicken breast served with creamy mashed potato, sautéed vegetables, fries, and brown sauce.",
            "550"
          ],
          [
            "Cheesy Chicken Balls with Onion & Pepper BBQ Sauce",
            "Minced chicken and cheese balls seasoned with onion and pepper, deep-fried and served with smoky BBQ sauce.",
            "500"
          ],
          [
            "Chicken Wings in BBQ Sauce",
            "Pan-grilled chicken wings marinated in salt and pepper, tossed in rich BBQ glaze.",
            "500"
          ],
          [
            "Avocado Chicken Bread Coin",
            "Roasted bread coins topped with seasoned chicken, creamy avocado dressing, cheese, and olives.",
            "550"
          ],
          [
            "Fish Fingers with Fries",
            "Crispy crumb-fried fish fingers served with golden French fries and tartar sauce.",
            "620"
          ]
        ]
      },
      {
        "title": "Sizzlers",
        "items": [
          [
            "Paneer Pineapple Stick Sizzler",
            "Grilled paneer and pineapple skewers served on a sizzling platter with sautéed vegetables, French fries, Mexican pineapple rice, and red sauce.",
            "600"
          ],
          [
            "Veg Stick Sizzler",
            "Crispy vegetable patty skewers served sizzling with sautéed vegetables, French fries, vegetable rice, and savory sauce.",
            "540"
          ],
          [
            "Veg Tawa Sizzler",
            "Assorted garden vegetables tossed on a sizzling hot tawa with aromatic Indian spices.",
            "400"
          ],
          [
            "Chicken Stick Sizzler",
            "Seasoned minced chicken skewers served on a sizzling platter with sautéed vegetables, fries, and chicken Mexican rice.",
            "650"
          ]
        ]
      },
      {
        "title": "Sandwiches",
        "items": [
          [
            "Veg Grilled Sandwich",
            "Two-layered grilled bread stuffed with cottage cheese, lettuce, vegetables, mint chutney, and a cheese slice.",
            "250"
          ],
          [
            "Veg Sandwich",
            "Fresh single-layered vegetable sandwich with flavorful spreads.",
            "200"
          ],
          [
            "Vegetable Supreme Sandwich",
            "Two-layered grilled sandwich loaded with a crispy veg patty, tomato, and lettuce, served with fries.",
            "300"
          ],
          [
            "Grilled Chicken Sandwich",
            "Two-layered grilled bread stuffed with a juicy chicken patty, tomato, lettuce, and mint sauce.",
            "330"
          ],
          [
            "Chicken Cheese Sandwich",
            "Two-layered butter-grilled sandwich stuffed with shredded chicken, melted cheese, lettuce, and vegetables, served with fries.",
            "350"
          ]
        ]
      },
      {
        "title": "Indian Soups & Shorba",
        "items": [
          [
            "Tomato Dhaniya Shorba",
            "Velvety roasted tomato broth infused with fresh coriander stems, ginger, garlic, and whole Indian spices.",
            "170"
          ],
          [
            "Murgh Dhaniya Shorba",
            "Aromatic chicken broth simmered with crushed ginger, garlic, whole garam masala, and boiled shredded chicken, finished with sesame oil.",
            "200"
          ]
        ]
      },
      {
        "title": "Tandoor & Indian Starters – Vegetarian",
        "items": [
          [
            "Ghee Roast Paneer (with Neer Dosa)",
            "Paneer cubes tossed in pure ghee with curry leaves and tangy ghee roast masala, topped with crisp curry patta and served with neer dosa.",
            "470"
          ],
          [
            "Mushroom Pepper Fry",
            "Boiled mushrooms tossed with chopped onion, chilli, crushed black pepper, soy sauce, and curry leaves.",
            "430"
          ],
          [
            "Paneer Akbari Tikka",
            "Cottage cheese stuffed with mint (pudina) and hung curd, marinated in Indian spices and charcoal-grilled, served with chutney.",
            "530"
          ],
          [
            "Doodhiya Kebab",
            "Sliced paneer stuffed with spiced mashed potato, dry fruits, khoya, and nuts, tawa-grilled and served with chutney.",
            "520"
          ],
          [
            "Mushroom Galouti Kebab",
            "Finely minced mushrooms tossed with aromatic Indian spices, shaped into patties, tawa-seared and served with chutney.",
            "470"
          ],
          [
            "Broccoli Cheese Kebab",
            "Sautéed broccoli blended with Indian spices, mashed potato, and cheese, tawa-grilled and served with chutney.",
            "430"
          ],
          [
            "Corn Matar Spinach Seekh Kebab",
            "Sweet corn, green peas, boiled spinach, and mashed potato seasoned with Indian spices, skewered and charcoal-grilled, served with chutney.",
            "370"
          ]
        ]
      },
      {
        "title": "Tandoor & Indian Starters – Non-Vegetarian",
        "items": [
          [
            "Ghee Roast Chicken (with Neer Dosa)",
            "Chicken tossed in ghee with curry leaves and tangy spiced ghee roast masala, served with neer dosa.",
            "590"
          ],
          [
            "Ghee Roast Mutton (with Sooji)",
            "Tender mutton tossed in ghee roast masala with tangy, spicy, and subtly sweet notes, served with sooji.",
            "690"
          ],
          [
            "Fish Fry / Tawa",
            "Boneless fish marinated in Indian spices and turmeric, deep-fried or tawa-seared and served with sauce.",
            "470"
          ],
          [
            "Chicken Pepper Fry",
            "Chicken tossed with chopped chilli, ginger, garlic, curry leaves, Indian spices, soy sauce, and crushed black pepper.",
            "450"
          ],
          [
            "Tandoori Chicken (Full / Half)",
            "Tender chicken marinated in hung curd and aromatic Indian spices, roasted in the tandoor and served with chutney.",
            "620 / 330"
          ],
          [
            "Murg Angara Tikka",
            "Boneless chicken cubes marinated in fiery Indian spices and hung curd, charcoal-grilled and served with chutney.",
            "480"
          ],
          [
            "Chicken Malai Tikka",
            "Succulent chicken cubes marinated in creamy cheese-and-curd paste, charcoal-grilled and topped with cheese, served with chutney.",
            "500"
          ],
          [
            "Mutton Seekh Kebab",
            "Juicy minced mutton seasoned with Indian spices, skewered and charcoal-grilled, served with mint chutney.",
            "695"
          ],
          [
            "Lahori Fish Tikka",
            "Fish marinated with Indian spices, cashew paste, onion, and hung curd, tandoor-grilled and served with chutney.",
            "580"
          ],
          [
            "Tarari Jhinga",
            "Prawns marinated in Indian spices, coated in crisp breadcrumbs, deep-fried and served with dipping sauce.",
            "600"
          ]
        ]
      },
      {
        "title": "Indian Main Course – Vegetarian",
        "items": [
          [
            "Mix Vegetable",
            "Assorted garden vegetables tossed with chopped ginger, masala, and Indian spices in a rich gravy.",
            "250"
          ],
          [
            "Chana Masala",
            "Boiled chickpeas simmered in a spiced onion-tomato masala, topped with onion rings.",
            "320"
          ],
          [
            "Mushroom Do Pyaza",
            "Mushrooms cooked with diced onions and aromatic Indian spices in a flavorful gravy.",
            "290"
          ],
          [
            "Palak Paneer",
            "Soft paneer cubes simmered in a smooth garlic-and-ghee tempered spinach gravy finished with cream.",
            "290"
          ],
          [
            "Khuley Palak",
            "Spiced spinach tossed with garlic, onion, and masala, topped with roasted papad.",
            "260"
          ],
          [
            "Aloo Jeera",
            "Boiled potato cubes tossed with roasted cumin seeds and tangy amchoor powder.",
            "220"
          ],
          [
            "Dal Fry",
            "Boiled arhar and moong lentils tempered with chopped ginger, garlic, and masala, topped with rogan.",
            "250"
          ],
          [
            "Dal Tadka",
            "Arhar lentils cooked with chopped masala and garlic, finished with a sizzling aromatic tadka.",
            "270"
          ],
          [
            "Dal Makhani",
            "Slow-cooked rajma, black urad dal, and chana dal finished with butter, cream, and Indian spices.",
            "370"
          ],
          [
            "Paneer Butter Masala",
            "Diced paneer simmered in a velvety tomato-cashew makhani gravy enriched with butter and cream.",
            "370"
          ],
          [
            "Paneer Tikka Masala",
            "Tandoor-grilled paneer cubes tossed in spiced makhani gravy finished with fresh cream.",
            "340"
          ],
          [
            "Diwani Handi",
            "Mixed seasonal vegetables cooked in a mildly spiced spinach gravy with cream, topped with ginger juliennes.",
            "270"
          ],
          [
            "Achari Broccoli / Gobi Masala",
            "Broccoli or cauliflower tossed with panch phoron masala and tangy pickled spices in a rich gravy.",
            "330"
          ]
        ]
      },
      {
        "title": "Indian Main Course – Non-Vegetarian",
        "items": [
          [
            "Chicken Tikka Masala",
            "Tandoor-roasted chicken cubes simmered in a spiced gravy finished with cream and butter.",
            "480"
          ],
          [
            "Rara Chicken",
            "Chicken pieces cooked together with spiced minced chicken keema and Indian spices, topped with ginger juliennes.",
            "480"
          ],
          [
            "Mutton Masala",
            "Tender mutton slow-cooked with chopped ginger, garlic, and thick Indian masala, topped with ginger juliennes.",
            "680"
          ],
          [
            "Mutton Rogan Josh",
            "Traditional aromatic Kashmiri mutton curry simmered in rich mutton stock and warm Indian spices.",
            "695"
          ],
          [
            "Rara Mutton",
            "Tender mutton pieces cooked with spiced mutton keema and rich mutton stock gravy.",
            "700"
          ],
          [
            "Butter Chicken",
            "Tandoor-roasted chicken simmered in a creamy tomato makhani gravy finished with butter and cream.",
            "530"
          ],
          [
            "Chicken Do Pyaza",
            "Chicken cooked in a rich spiced gravy with double the diced onions and a touch of cream.",
            "480"
          ],
          [
            "Chicken Kali Mirchi Masala",
            "Chicken simmered in a rich ginger-garlic gravy flavored with freshly crushed black pepper.",
            "480"
          ],
          [
            "Mangalore Fish Curry",
            "Coastal-style fish simmered in a tangy and spicy coconut-based Mangalorean gravy.",
            "460"
          ],
          [
            "Sarson Fish Curry",
            "Pan-fried fish cooked in a pungent mustard (sarson) and poppy seed (khus khus) paste with Indian spices.",
            "480"
          ]
        ]
      },
      {
        "title": "Indian Breads",
        "items": [
          [
            "Tandoori Roti (Plain / Butter)",
            "Whole wheat flatbread baked in the clay tandoor.",
            "40 / 55"
          ],
          [
            "Naan (Butter / Plain / Garlic)",
            "Soft leavened refined flour flatbread baked in the tandoor.",
            "75 / 60 / 85"
          ],
          [
            "Cheese Naan",
            "Tandoor-baked leavened flatbread stuffed with melted cheese.",
            "85"
          ],
          [
            "Cheese Garlic Naan",
            "Tandoor-baked leavened flatbread stuffed with cheese and topped with roasted garlic.",
            "100"
          ],
          [
            "Lachha Paratha",
            "Multi-layered flaky whole wheat flatbread baked in the tandoor.",
            "60"
          ],
          [
            "Pudina Lachha Paratha",
            "Flaky layered whole wheat flatbread infused with dried mint leaves.",
            "70"
          ]
        ]
      },
      {
        "title": "South Indian Breads & Local Specialties",
        "items": [
          [
            "Akki Roti (1 Pc)",
            "Traditional Malnad-style rice flour flatbread roasted on a griddle.",
            "35"
          ],
          [
            "Ragi Roti",
            "Nutritious finger millet flatbread cooked crisp on a griddle.",
            "50"
          ],
          [
            "Ragi Mudde",
            "Traditional steamed finger millet balls.",
            "60"
          ],
          [
            "Kadubu",
            "Steamed rice dumplings, a classic Malnad delicacy.",
            "60"
          ],
          [
            "Sooji",
            "Savory semolina preparation.",
            "80"
          ]
        ]
      },
      {
        "title": "Biryani & Rice",
        "items": [
          [
            "Vegetable Hyderabadi Biryani",
            "Fragrant basmati rice layered with spiced vegetables, dum-cooked with biryani masala and served with raita.",
            "380"
          ],
          [
            "Forest Officer Pulao",
            "Basmati rice tossed with fresh vegetables, saffron (kesar), and ghee, topped with browned onions.",
            "280"
          ],
          [
            "Kashmiri Pulao",
            "Aromatic basmati rice tossed with dry fruits, fresh fruits, ghee, and mild sweetness, topped with browned onions.",
            "280"
          ],
          [
            "Kaju Moti Pulao",
            "Basmati rice tossed with chickpeas and roasted cashews, topped with browned onions.",
            "270"
          ],
          [
            "Steamed Rice",
            "Fluffy steamed basmati rice.",
            "200"
          ],
          [
            "Ghee Rice / Jeera Rice",
            "Fragrant basmati rice tossed with pure ghee or roasted cumin seeds, topped with browned onions.",
            "230 / 200"
          ],
          [
            "Murgh Parda Dum Biryani",
            "Spiced chicken dum-cooked with fragrant basmati rice under a sealed pastry crust, served with raita.",
            "550"
          ],
          [
            "Mutton Hyderabadi Dum Biryani",
            "Tender mutton marinated in Indian spices and hung curd, dum-cooked with basmati rice and served with raita.",
            "650"
          ]
        ]
      },
      {
        "title": "Desserts",
        "items": [
          [
            "Gajar Ka Halwa",
            "Traditional slow-cooked grated carrot pudding enriched with ghee, milk, and nuts.",
            "180"
          ],
          [
            "Moong Dal Halwa",
            "Rich, slow-roasted yellow lentil pudding cooked in pure ghee and cardamom.",
            "250"
          ],
          [
            "Caramel Custard",
            "Silky baked custard topped with a smooth golden caramel glaze.",
            "220"
          ],
          [
            "Darshan with Ice Cream",
            "Crispy honey-glazed flat noodles served warm alongside vanilla ice cream.",
            "250"
          ],
          [
            "Gulab Jamun (3 Pcs)",
            "Soft milk-solid dumplings soaked in warm rose-cardamom sugar syrup.",
            "150"
          ],
          [
            "Mango Cheesecake (1 Pc)",
            "Creamy mango-infused cheesecake on a crisp biscuit base.",
            "220"
          ],
          [
            "Tiramisu (1 Pc)",
            "Classic Italian coffee-soaked sponge layered with whipped mascarpone cream and cocoa.",
            "270"
          ],
          [
            "Caramelized Banana with Ice Cream",
            "Warm caramelized banana served with a scoop of creamy ice cream.",
            "250"
          ],
          [
            "Choice of Ice Cream (2 Scoops)",
            "Choice of Vanilla, Chocolate, or Strawberry.",
            "180"
          ]
        ]
      }
    ]
  }
];
