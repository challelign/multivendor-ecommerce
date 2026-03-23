export const categories = [
  {
    name: "Vehicles",
    name_am: "ተሽከርካሪዎች",
    slug: "vehicles",
    color: "#1E3A8A",
    attributes: [
      {
        blockType: "selectFilter",
        name: "Condition",
        name_am: "ሁኔታ",
        slug: "condition",
        options: [
          { label: "New", label_am: "አዲስ", value: "new" },
          {
            label: "Used (Foreign)",
            label_am: "ያገለገለ (ከውጭ የመጣ)",
            value: "used_foreign",
          },
          {
            label: "Used (Local)",
            label_am: "ያገለገለ (እዚህ የሰራ)",
            value: "used_local",
          },
        ],
      },
    ],
    subcategories: [
      {
        name: "Cars",
        name_am: "መኪናዎች",
        slug: "cars",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Body Type",
            name_am: "የሰውነት አይነት",
            slug: "body-type",
            options: [
              { label: "Sedan", label_am: "ሰዳን", value: "sedan" },
              { label: "SUV", label_am: "ኤስዩቪ", value: "suv" },
              { label: "Hatchback", label_am: "ሃችባክ", value: "hatchback" },
              { label: "Pickup", label_am: "ፒካፕ", value: "pickup" },
              { label: "Van", label_am: "ቫን", value: "van" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Transmission",
            name_am: "ትራንስሚሽን",
            slug: "transmission",
            options: [
              { label: "Manual", label_am: "ማኑዋል", value: "manual" },
              { label: "Automatic", label_am: "አውቶማቲክ", value: "automatic" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Fuel Type",
            name_am: "የነዳጅ አይነት",
            slug: "fuel-type",
            options: [
              { label: "Petrol", label_am: "ቤንዚን", value: "petrol" },
              { label: "Diesel", label_am: "ናፍጣ", value: "diesel" },
              {
                label: "Electric/Hybrid",
                label_am: "ኤሌክትሪክ",
                value: "electric",
              },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Year of Manufacture",
            name_am: "የተመረተበት አመት",
            slug: "year",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Mileage (km)",
            name_am: "የተጓዘው ኪሎሜትር",
            slug: "mileage",
            dataType: "number",
          },
        ],
      },
      {
        name: "Motorcycles & Scooters",
        name_am: "ሞተር ሳይክሎች እና ስኩተሮች",
        slug: "motorcycles-scooters",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Engine Capacity (cc)",
            name_am: "የሞተር መጠን (CC)",
            slug: "engine-capacity",
            dataType: "number",
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              {
                label: "Used (Foreign)",
                label_am: "ያገለገለ (ከውጭ የመጣ)",
                value: "used_foreign",
              },
              {
                label: "Used (Local)",
                label_am: "ያገለገለ (እዚህ የሰራ)",
                value: "used_local",
              },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Year of Manufacture",
            name_am: "የተመረተበት አመት",
            slug: "year",
            dataType: "number",
          },
        ],
      },
      {
        name: "Trucks & Trailers",
        name_am: "ጭነት መኪናዎች እና ተሳቢዎች",
        slug: "trucks-trailers",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              {
                label: "Used (Foreign)",
                label_am: "ያገለገለ (ከውጭ የመጣ)",
                value: "used_foreign",
              },
              {
                label: "Used (Local)",
                label_am: "ያገለገለ (እዚህ የሰራ)",
                value: "used_local",
              },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Fuel Type",
            name_am: "የነዳጅ አይነት",
            slug: "fuel-type",
            options: [
              { label: "Petrol", label_am: "ቤንዚን", value: "petrol" },
              { label: "Diesel", label_am: "ናፍጣ", value: "diesel" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Transmission",
            name_am: "ትራንስሚሽን",
            slug: "transmission",
            options: [
              { label: "Manual", label_am: "ማኑዋል", value: "manual" },
              { label: "Automatic", label_am: "አውቶማቲክ", value: "automatic" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Year of Manufacture",
            name_am: "የተመረተበት አመት",
            slug: "year",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Mileage (km)",
            name_am: "የተጓዘው ኪሎሜትር",
            slug: "mileage",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Gross Vehicle Weight (kg)",
            name_am: "አጠቃላይ ክብደት (ኪ.ግ)",
            slug: "gvw",
            dataType: "number",
          },
        ],
      },
      {
        name: "Buses & Microbuses",
        name_am: "አውቶቡሶች እና ሚኒባሶች",
        slug: "buses-microbuses",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              {
                label: "Used (Foreign)",
                label_am: "ያገለገለ (ከውጭ የመጣ)",
                value: "used_foreign",
              },
              {
                label: "Used (Local)",
                label_am: "ያገለገለ (እዚህ የሰራ)",
                value: "used_local",
              },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Fuel Type",
            name_am: "የነዳጅ አይነት",
            slug: "fuel-type",
            options: [
              { label: "Petrol", label_am: "ቤንዚን", value: "petrol" },
              { label: "Diesel", label_am: "ናፍጣ", value: "diesel" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Transmission",
            name_am: "ትራንስሚሽን",
            slug: "transmission",
            options: [
              { label: "Manual", label_am: "ማኑዋል", value: "manual" },
              { label: "Automatic", label_am: "አውቶማቲክ", value: "automatic" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Year of Manufacture",
            name_am: "የተመረተበት አመት",
            slug: "year",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Mileage (km)",
            name_am: "የተጓዘው ኪሎሜትር",
            slug: "mileage",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Seating Capacity",
            name_am: "የመቀመጫ አቅም",
            slug: "seating-capacity",
            dataType: "number",
          },
        ],
      },
      {
        name: "Construction & Heavy Machinery",
        name_am: "የግንባታ ማሽነሪ",
        slug: "construction-heavy-machinery",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Excavator", label_am: "ኤክስኬቬተር", value: "excavator" },
              { label: "Bulldozer", label_am: "ቡልዶዘር", value: "bulldozer" },
              { label: "Loader", label_am: "ሎደር", value: "loader" },
              { label: "Crane", label_am: "ክሬን", value: "crane" },
              { label: "Forklift", label_am: "ፎርክሊፍት", value: "forklift" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Year of Manufacture",
            name_am: "የተመረተበት አመት",
            slug: "year",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Operating Hours",
            name_am: "የስራ ሰዓታት",
            slug: "operating-hours",
            dataType: "number",
          },
        ],
      },
      {
        name: "Watercraft & Boats",
        name_am: "ጀልባዎች",
        slug: "watercraft-boats",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Motorboat", label_am: "ሞተር ጀልባ", value: "motorboat" },
              { label: "Sailboat", label_am: "ሸራ ጀልባ", value: "sailboat" },
              { label: "Yacht", label_am: "ያት", value: "yacht" },
              { label: "Jet Ski", label_am: "ጀት ስኪ", value: "jet-ski" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Length (m)",
            name_am: "ርዝመት (ሜ)",
            slug: "length",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Year of Manufacture",
            name_am: "የተመረተበት አመት",
            slug: "year",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Engine Hours",
            name_am: "የሞተር ሰዓታት",
            slug: "engine-hours",
            dataType: "number",
          },
        ],
      },
      {
        name: "Vehicle Parts & Accessories",
        name_am: "የመኪና መለዋወጫዎች",
        slug: "vehicle-parts-accessories",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
              { label: "Refurbished", label_am: "የታደሰ", value: "refurbished" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Compatibility (Make/Model/Year)",
            name_am: "ተኳሃኝነት (ሞዴል/አመት)",
            slug: "compatibility",
          },
        ],
      },
      {
        name: "Tires & Rims",
        name_am: "ጎማዎች",
        slug: "tires-rims",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Size",
            name_am: "መጠን",
            slug: "size",
          },
          {
            blockType: "selectFilter",
            name: "Season",
            name_am: "ወቅት",
            slug: "season",
            options: [
              { label: "Summer", label_am: "ክረምት", value: "summer" },
              { label: "Winter", label_am: "በጋ", value: "winter" },
              { label: "All-Season", label_am: "ሁሉም ወቅት", value: "all-season" },
            ],
          },
        ],
      },
      {
        name: "Automotive Tools",
        name_am: "የመኪና እቃዎች",
        slug: "automotive-tools",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Hand Tool", label_am: "የእጅ መሳሪያ", value: "hand" },
              { label: "Power Tool", label_am: "የኤሌክትሪክ መሳሪያ", value: "power" },
            ],
          },
        ],
      },
      {
        name: "Auto Electronics",
        name_am: "የመኪና ኤሌክትሮኒክስ",
        slug: "auto-electronics",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "GPS", label_am: "ጂፒኤስ", value: "gps" },
              { label: "Stereo", label_am: "ስቴሪዮ", value: "stereo" },
              { label: "Dashcam", label_am: "ዳሽካም", value: "dashcam" },
              {
                label: "Backup Camera",
                label_am: "ኋላ ካሜራ",
                value: "backup-camera",
              },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Property",
    name_am: "የማይንቀሳቀስ ንብረት",
    slug: "property",
    color: "#065F46",
    attributes: [
      {
        blockType: "selectFilter",
        name: "Furnishing",
        name_am: "የቤት እቃዎች",
        slug: "furnishing",
        options: [
          { label: "Furnished", label_am: "የተሟላ", value: "furnished" },
          {
            label: "Semi-Furnished",
            label_am: "በከፊል የተሟላ",
            value: "semi-furnished",
          },
          { label: "Unfurnished", label_am: "ያልተሟላ", value: "unfurnished" },
        ],
      },
    ],
    subcategories: [
      {
        name: "Houses for Sale",
        name_am: "የሚሸጡ ቤቶች",
        slug: "houses-for-sale",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Area (sqm)",
            name_am: "ስፋት (ካሬ)",
            slug: "area",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Bedrooms",
            name_am: "የመኝታ ክፍሎች",
            slug: "bedrooms",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Bathrooms",
            name_am: "መታጠቢያ ቤቶች",
            slug: "bathrooms",
            dataType: "number",
          },
        ],
      },
      {
        name: "Houses for Rent",
        name_am: "የሚከራዩ ቤቶች",
        slug: "houses-for-rent",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Bedrooms",
            name_am: "የመኝታ ክፍሎች",
            slug: "bedrooms",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Bathrooms",
            name_am: "መታጠቢያ ቤቶች",
            slug: "bathrooms",
            dataType: "number",
          },
        ],
      },
      {
        name: "Apartments for Sale",
        name_am: "የሚሸጡ አፓርታማዎች",
        slug: "apartments-for-sale",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Area (sqm)",
            name_am: "ስፋት (ካሬ)",
            slug: "area",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Bedrooms",
            name_am: "የመኝታ ክፍሎች",
            slug: "bedrooms",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Bathrooms",
            name_am: "መታጠቢያ ቤቶች",
            slug: "bathrooms",
            dataType: "number",
          },
        ],
      },
      {
        name: "Apartments for Rent",
        name_am: "የሚከራዩ አፓርታማዎች",
        slug: "apartments-for-rent",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Bedrooms",
            name_am: "የመኝታ ክፍሎች",
            slug: "bedrooms",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Bathrooms",
            name_am: "መታጠቢያ ቤቶች",
            slug: "bathrooms",
            dataType: "number",
          },
        ],
      },
      {
        name: "Commercial Property for Sale",
        name_am: "የሚሸጥ የንግድ ቦታ",
        slug: "commercial-property-for-sale",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Area (sqm)",
            name_am: "ስፋት (ካሬ)",
            slug: "area",
            dataType: "number",
          },
          {
            blockType: "selectFilter",
            name: "Property Type",
            name_am: "የንብረት አይነት",
            slug: "property-type",
            options: [
              { label: "Office", label_am: "ቢሮ", value: "office" },
              { label: "Retail", label_am: "ሱቅ", value: "retail" },
              { label: "Warehouse", label_am: "መጋዘን", value: "warehouse" },
              { label: "Industrial", label_am: "ኢንዱስትሪ", value: "industrial" },
            ],
          },
        ],
      },
      {
        name: "Commercial Property for Rent",
        name_am: "የሚከራይ የንግድ ቦታ",
        slug: "commercial-property-for-rent",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Area (sqm)",
            name_am: "ስፋት (ካሬ)",
            slug: "area",
            dataType: "number",
          },
          {
            blockType: "selectFilter",
            name: "Property Type",
            name_am: "የንብረት አይነት",
            slug: "property-type",
            options: [
              { label: "Office", label_am: "ቢሮ", value: "office" },
              { label: "Retail", label_am: "ሱቅ", value: "retail" },
              { label: "Warehouse", label_am: "መጋዘን", value: "warehouse" },
              { label: "Industrial", label_am: "ኢንዱስትሪ", value: "industrial" },
            ],
          },
        ],
      },
      {
        name: "Land & Plots for Sale",
        name_am: "የሚሸጥ መሬት",
        slug: "land-plots-for-sale",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Area (sqm)",
            name_am: "ስፋት (ካሬ)",
            slug: "area",
            dataType: "number",
          },
          {
            blockType: "selectFilter",
            name: "Land Use",
            name_am: "የመሬት አጠቃቀም",
            slug: "land-use",
            options: [
              { label: "Residential", label_am: "መኖሪያ", value: "residential" },
              { label: "Commercial", label_am: "ንግድ", value: "commercial" },
              {
                label: "Agricultural",
                label_am: "ግብርና",
                value: "agricultural",
              },
              { label: "Mixed Use", label_am: "ድብልቅ", value: "mixed" },
            ],
          },
        ],
      },
      {
        name: "Land & Plots for Rent",
        name_am: "የሚከራይ መሬት",
        slug: "land-plots-for-rent",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Area (sqm)",
            name_am: "ስፋት (ካሬ)",
            slug: "area",
            dataType: "number",
          },
          {
            blockType: "selectFilter",
            name: "Land Use",
            name_am: "የመሬት አጠቃቀም",
            slug: "land-use",
            options: [
              { label: "Residential", label_am: "መኖሪያ", value: "residential" },
              { label: "Commercial", label_am: "ንግድ", value: "commercial" },
              {
                label: "Agricultural",
                label_am: "ግብርና",
                value: "agricultural",
              },
              { label: "Mixed Use", label_am: "ድብልቅ", value: "mixed" },
            ],
          },
        ],
      },
      {
        name: "Short Let & Vacation Rentals",
        name_am: "የእረፍት ጊዜ ኪራይ",
        slug: "short-let-vacation-rentals",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Bedrooms",
            name_am: "የመኝታ ክፍሎች",
            slug: "bedrooms",
            dataType: "number",
          },
          {
            blockType: "rangeFilter",
            name: "Bathrooms",
            name_am: "መታጠቢያ ቤቶች",
            slug: "bathrooms",
            dataType: "number",
          },
          {
            blockType: "selectFilter",
            name: "Furnishing",
            name_am: "የቤት እቃዎች",
            slug: "furnishing",
            options: [
              {
                label: "Fully Furnished",
                label_am: "ሙሉ የተሟላ",
                value: "furnished",
              },
              {
                label: "Semi-Furnished",
                label_am: "በከፊል",
                value: "semi-furnished",
              },
              { label: "Unfurnished", label_am: "ያልተሟላ", value: "unfurnished" },
            ],
          },
        ],
      },
      {
        name: "Event Venues",
        name_am: "የዝግጅት ቦታዎች",
        slug: "event-venues",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Capacity (persons)",
            name_am: "አቅም (ሰዎች)",
            slug: "capacity",
            dataType: "number",
          },
          {
            blockType: "selectFilter",
            name: "Venue Type",
            name_am: "የቦታ አይነት",
            slug: "venue-type",
            options: [
              { label: "Indoor", label_am: "በቤት ውስጥ", value: "indoor" },
              { label: "Outdoor", label_am: "በውጪ", value: "outdoor" },
              { label: "Both", label_am: "ሁለቱም", value: "both" },
            ],
          },
        ],
      },
      {
        name: "Office Spaces",
        name_am: "የቢሮ ቦታዎች",
        slug: "office-spaces",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Area (sqm)",
            name_am: "ስፋት (ካሬ)",
            slug: "area",
            dataType: "number",
          },
          {
            blockType: "selectFilter",
            name: "Office Type",
            name_am: "የቢሮ አይነት",
            slug: "office-type",
            options: [
              { label: "Private Office", label_am: "የግል ቢሮ", value: "private" },
              {
                label: "Co-working Space",
                label_am: "ጋራ ቢሮ",
                value: "coworking",
              },
              {
                label: "Executive Suite",
                label_am: "ስራ አስፈጻሚ ክፍል",
                value: "executive",
              },
            ],
          },
        ],
      },
      {
        name: "New Developments",
        name_am: "አዳዲስ ግንባታዎች",
        slug: "new-developments",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Development Type",
            name_am: "የግንባታ አይነት",
            slug: "dev-type",
            options: [
              { label: "Residential", label_am: "መኖሪያ", value: "residential" },
              { label: "Commercial", label_am: "ንግድ", value: "commercial" },
              { label: "Mixed Use", label_am: "ድብልቅ", value: "mixed" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Expected Completion Year",
            name_am: "የሚጠናቀቅበት አመት",
            slug: "completion-year",
            dataType: "number",
          },
        ],
      },
    ],
  },
  {
    name: "Phones & Tablets",
    name_am: "ስልኮች እና ታብሌቶች",
    slug: "phones-tablets",
    color: "#0EA5E9",
    attributes: [
      {
        blockType: "selectFilter",
        name: "Condition",
        name_am: "ሁኔታ",
        slug: "condition",
        options: [
          { label: "Brand New", label_am: "አዲስ", value: "new" },
          { label: "Used", label_am: "ያገለገለ", value: "used" },
          { label: "Refurbished", label_am: "የታደሰ", value: "refurbished" },
        ],
      },
    ],
    subcategories: [
      {
        name: "Mobile Phones",
        name_am: "ሞባይል ስልኮች",
        slug: "mobile-phones",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Brand",
            name_am: "ብራንድ",
            slug: "brand",
            options: [
              { label: "Apple", label_am: "አፕል", value: "apple" },
              { label: "Samsung", label_am: "ሳምሰንግ", value: "samsung" },
              { label: "Google", label_am: "ጎግል", value: "google" },
              { label: "Tecno", label_am: "ቴክኖ", value: "tecno" },
              { label: "Infinix", label_am: "ኢንፊኒክስ", value: "infinix" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "textFilter",
            name: "RAM (GB)",
            name_am: "ራም (GB)",
            slug: "ram",
          },
          {
            blockType: "textFilter",
            name: "Storage (GB)",
            name_am: "ስቶሬጅ (GB)",
            slug: "storage",
          },
        ],
      },
      {
        name: "Tablets",
        name_am: "ታብሌቶች",
        slug: "tablets",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Brand",
            name_am: "ብራንድ",
            slug: "brand",
            options: [
              { label: "Apple", label_am: "አፕል", value: "apple" },
              { label: "Samsung", label_am: "ሳምሰንግ", value: "samsung" },
              { label: "Huawei", label_am: "ሁዋዌ", value: "huawei" },
              { label: "Lenovo", label_am: "ሌኖቮ", value: "lenovo" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "textFilter",
            name: "RAM (GB)",
            name_am: "ራም (GB)",
            slug: "ram",
          },
          {
            blockType: "textFilter",
            name: "Storage (GB)",
            name_am: "ስቶሬጅ (GB)",
            slug: "storage",
          },
          {
            blockType: "textFilter",
            name: "Screen Size (inches)",
            name_am: "ስክሪን መጠን (ኢንች)",
            slug: "screen-size",
          },
        ],
      },
      {
        name: "Smart Watches",
        name_am: "ስማርት ሰዓቶች",
        slug: "smart-watches",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Brand",
            name_am: "ብራንድ",
            slug: "brand",
            options: [
              { label: "Apple", label_am: "አፕል", value: "apple" },
              { label: "Samsung", label_am: "ሳምሰንግ", value: "samsung" },
              { label: "Garmin", label_am: "ጋርሚን", value: "garmin" },
              { label: "Fitbit", label_am: "ፊትቢት", value: "fitbit" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Phone Accessories",
        name_am: "የስልክ መለዋወጫዎች",
        slug: "phone-accessories",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Case", label_am: "ኬዝ", value: "case" },
              {
                label: "Screen Protector",
                label_am: "ስክሪን ፕሮቴክተር",
                value: "screen-protector",
              },
              { label: "Charger", label_am: "ቻርጀር", value: "charger" },
              { label: "Cable", label_am: "ኬብል", value: "cable" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Tablet Accessories",
        name_am: "የታብሌት መለዋወጫዎች",
        slug: "tablet-accessories",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Case", label_am: "ኬዝ", value: "case" },
              {
                label: "Screen Protector",
                label_am: "ስክሪን ፕሮቴክተር",
                value: "screen-protector",
              },
              { label: "Stylus", label_am: "ስታይለስ", value: "stylus" },
              { label: "Keyboard", label_am: "ኪቦርድ", value: "keyboard" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Headphones",
        name_am: "የጆሮ ማዳመጫዎች",
        slug: "headphones",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Over-Ear", label_am: "ኦቨር-ኢያር", value: "over-ear" },
              { label: "On-Ear", label_am: "ኦን-ኢያር", value: "on-ear" },
              { label: "In-Ear", label_am: "ኢን-ኢያር", value: "in-ear" },
              {
                label: "True Wireless",
                label_am: "ትሩ ዋየርለስ",
                value: "true-wireless",
              },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Connectivity",
            name_am: "ግንኙነት",
            slug: "connectivity",
            options: [
              { label: "Wired", label_am: "በኬብል", value: "wired" },
              { label: "Wireless", label_am: "ዋየርለስ", value: "wireless" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Power Banks",
        name_am: "ፓወር ባንኮች",
        slug: "power-banks",
        attributes: [
          {
            blockType: "rangeFilter",
            name: "Capacity (mAh)",
            name_am: "አቅም (mAh)",
            slug: "capacity",
            dataType: "number",
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Chargers & Cables",
        name_am: "ቻርጀሮች እና ገመዶች",
        slug: "chargers-cables",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Charger", label_am: "ቻርጀር", value: "charger" },
              { label: "Cable", label_am: "ኬብል", value: "cable" },
              { label: "Adapter", label_am: "አዳፕተር", value: "adapter" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Screen Protectors",
        name_am: "ስክሪን ፕሮቴክተሮች",
        slug: "screen-protectors",
        attributes: [
          {
            blockType: "textFilter",
            name: "Device Compatibility",
            name_am: "ተኳሃኝነት",
            slug: "compatibility",
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [{ label: "New", label_am: "አዲስ", value: "new" }],
          },
        ],
      },
      {
        name: "Phone Parts",
        name_am: "የስልክ ክፍሎች",
        slug: "phone-parts",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Part Type",
            name_am: "የክፍል አይነት",
            slug: "part-type",
            options: [
              { label: "Screen", label_am: "ስክሪን", value: "screen" },
              { label: "Battery", label_am: "ባትሪ", value: "battery" },
              { label: "Camera", label_am: "ካሜራ", value: "camera" },
              {
                label: "Charging Port",
                label_am: "ቻርጂንግ ፖርት",
                value: "charging-port",
              },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
              { label: "Refurbished", label_am: "የታደሰ", value: "refurbished" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Electronics",
    name_am: "ኤሌክትሮኒክስ",
    slug: "electronics",
    color: "#7C3AED",
    attributes: [
      {
        blockType: "selectFilter",
        name: "Condition",
        name_am: "ሁኔታ",
        slug: "condition",
        options: [
          { label: "New", label_am: "አዲስ", value: "new" },
          { label: "Used", label_am: "ያገለገለ", value: "used" },
        ],
      },
    ],
    subcategories: [
      {
        name: "Laptops",
        name_am: "ላፕቶፖች",
        slug: "laptops",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Processor",
            name_am: "ፕሮሰሰር",
            slug: "processor",
            options: [
              { label: "Intel i3", label_am: "Intel i3", value: "i3" },
              { label: "Intel i5", label_am: "Intel i5", value: "i5" },
              { label: "Intel i7", label_am: "Intel i7", value: "i7" },
              { label: "AMD Ryzen", label_am: "AMD Ryzen", value: "ryzen" },
              {
                label: "Apple M1/M2",
                label_am: "Apple Silicon",
                value: "apple-silicon",
              },
            ],
          },
          { blockType: "textFilter", name: "RAM", name_am: "ራም", slug: "ram" },
          {
            blockType: "textFilter",
            name: "Storage Type",
            name_am: "የስቶሬጅ አይነት",
            slug: "storage-type",
          },
        ],
      },
      {
        name: "Desktop Computers",
        name_am: "ዴስክቶፕ ኮምፒውተሮች",
        slug: "desktop-computers",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Processor",
            name_am: "ፕሮሰሰር",
            slug: "processor",
            options: [
              { label: "Intel i3", label_am: "Intel i3", value: "i3" },
              { label: "Intel i5", label_am: "Intel i5", value: "i5" },
              { label: "Intel i7", label_am: "Intel i7", value: "i7" },
              { label: "AMD Ryzen", label_am: "AMD Ryzen", value: "ryzen" },
            ],
          },
          { blockType: "textFilter", name: "RAM", name_am: "ራም", slug: "ram" },
          {
            blockType: "textFilter",
            name: "Storage Type",
            name_am: "የስቶሬጅ አይነት",
            slug: "storage-type",
          },
          {
            blockType: "selectFilter",
            name: "Form Factor",
            name_am: "ፎርም ፋክተር",
            slug: "form-factor",
            options: [
              { label: "Tower", label_am: "ታወር", value: "tower" },
              { label: "Mini PC", label_am: "ሚኒ ፒሲ", value: "mini" },
              { label: "All-in-One", label_am: "ኦል-ኢን-ዋን", value: "aio" },
            ],
          },
        ],
      },
      {
        name: "Computer Accessories",
        name_am: "የኮምፒውተር መለዋወጫዎች",
        slug: "computer-accessories",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Mouse", label_am: "ማውስ", value: "mouse" },
              { label: "Keyboard", label_am: "ኪቦርድ", value: "keyboard" },
              { label: "Monitor", label_am: "ሞኒተር", value: "monitor" },
              { label: "Speaker", label_am: "ስፒከር", value: "speaker" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Computer Components",
        name_am: "የኮምፒውተር ክፍሎች",
        slug: "computer-components",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Component Type",
            name_am: "የክፍል አይነት",
            slug: "component-type",
            options: [
              { label: "CPU", label_am: "ሲፒዩ", value: "cpu" },
              { label: "GPU", label_am: "ጂፒዩ", value: "gpu" },
              {
                label: "Motherboard",
                label_am: "ማዘርቦርድ",
                value: "motherboard",
              },
              { label: "RAM", label_am: "ራም", value: "ram" },
              { label: "Storage", label_am: "ስቶሬጅ", value: "storage" },
              { label: "Power Supply", label_am: "ፓወር ሰፕላይ", value: "psu" },
              { label: "Cooling", label_am: "ኩሊንግ", value: "cooling" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Monitors",
        name_am: "ሞኒተሮች",
        slug: "monitors",
        attributes: [
          {
            blockType: "textFilter",
            name: "Screen Size (inches)",
            name_am: "ስክሪን መጠን (ኢንች)",
            slug: "screen-size",
          },
          {
            blockType: "textFilter",
            name: "Resolution",
            name_am: "ሪዞሉሽን",
            slug: "resolution",
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Printers & Scanners",
        name_am: "ፕሪንተሮች እና ስካነሮች",
        slug: "printers-scanners",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Printer", label_am: "ፕሪንተር", value: "printer" },
              { label: "Scanner", label_am: "ስካነር", value: "scanner" },
              {
                label: "All-in-One",
                label_am: "ኦል-ኢን-ዋን",
                value: "all-in-one",
              },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Networking Equipment",
        name_am: "የኔትወርክ እቃዎች",
        slug: "networking-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Router", label_am: "ራውተር", value: "router" },
              { label: "Switch", label_am: "ስዊች", value: "switch" },
              { label: "Access Point", label_am: "አክሰስ ፖይንት", value: "ap" },
              { label: "Modem", label_am: "ሞደም", value: "modem" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "TV & Video Equipment",
        name_am: "ቲቪ እና ቪዲዮ",
        slug: "tv-video-equipment",
        attributes: [
          {
            blockType: "textFilter",
            name: "Screen Size (inches)",
            name_am: "ስክሪን መጠን (ኢንች)",
            slug: "screen-size",
          },
          {
            blockType: "textFilter",
            name: "Resolution",
            name_am: "ሪዞሉሽን",
            slug: "resolution",
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Cameras & Photography",
        name_am: "ካሜራዎች",
        slug: "cameras-photography",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "DSLR", label_am: "ዲኤስኤልአር", value: "dslr" },
              { label: "Mirrorless", label_am: "ሚርርለስ", value: "mirrorless" },
              {
                label: "Point & Shoot",
                label_am: "ፖይንት ኤንድ ሹት",
                value: "point-shoot",
              },
              { label: "Action Camera", label_am: "አክሽን ካሜራ", value: "action" },
              { label: "Drone", label_am: "ድሮን", value: "drone" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Megapixels",
            name_am: "ሜጋፒክስል",
            slug: "megapixels",
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Audio & Music Equipment",
        name_am: "የድምጽ እቃዎች",
        slug: "audio-music-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Speaker", label_am: "ስፒከር", value: "speaker" },
              { label: "Headphones", label_am: "ሄድፎን", value: "headphones" },
              { label: "Microphone", label_am: "ማይክ", value: "microphone" },
              { label: "Amplifier", label_am: "አምፕሊፋየር", value: "amplifier" },
              { label: "Instrument", label_am: "መሳሪያ", value: "instrument" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Video Game Consoles",
        name_am: "የቪዲዮ ጌም ማሽኖች",
        slug: "video-game-consoles",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Console Type",
            name_am: "ኮንሶል አይነት",
            slug: "console-type",
            options: [
              {
                label: "PlayStation",
                label_am: "ፕሌይስቴሽን",
                value: "playstation",
              },
              { label: "Xbox", label_am: "ኤክስቦክስ", value: "xbox" },
              { label: "Nintendo", label_am: "ኒንቴንዶ", value: "nintendo" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Video Games",
        name_am: "የቪዲዮ ጌሞች",
        slug: "video-games",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Platform",
            name_am: "ፕላትፎርም",
            slug: "platform",
            options: [
              {
                label: "PlayStation",
                label_am: "ፕሌይስቴሽን",
                value: "playstation",
              },
              { label: "Xbox", label_am: "ኤክስቦክስ", value: "xbox" },
              { label: "Nintendo", label_am: "ኒንቴንዶ", value: "nintendo" },
              { label: "PC", label_am: "ፒሲ", value: "pc" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Security & Surveillance",
        name_am: "ሴኪዩሪቲ ካሜራዎች",
        slug: "security-surveillance",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Camera", label_am: "ካሜራ", value: "camera" },
              { label: "Alarm System", label_am: "አላም ሲስተም", value: "alarm" },
              {
                label: "Access Control",
                label_am: "አክሰስ ኮንትሮል",
                value: "access-control",
              },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Software",
        name_am: "ሶፍትዌር",
        slug: "software",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Software Type",
            name_am: "የሶፍትዌር አይነት",
            slug: "software-type",
            options: [
              {
                label: "Operating System",
                label_am: "ኦፕሬቲንግ ሲስተም",
                value: "os",
              },
              {
                label: "Productivity",
                label_am: "ፕሮዳክቲቪቲ",
                value: "productivity",
              },
              { label: "Creative", label_am: "ክሪዬቲቭ", value: "creative" },
              { label: "Security", label_am: "ሴኪዩሪቲ", value: "security" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "License Type",
            name_am: "የፍቃድ አይነት",
            slug: "license",
            options: [
              { label: "Digital", label_am: "ዲጂታል", value: "digital" },
              { label: "Physical", label_am: "ፊዚካል", value: "physical" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Home, Furniture & Appliances",
    name_am: "የቤት እቃዎች፣ ፈርኒቸር እና ኤሌክትሮኒክስ",
    slug: "home-furniture-appliances",
    color: "#F59E0B",
    subcategories: [
      {
        name: "Furniture",
        name_am: "ፈርኒቸር",
        slug: "furniture",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Material",
            name_am: "ቁሳቁስ",
            slug: "material",
            options: [
              { label: "Wood", label_am: "እንጨት", value: "wood" },
              { label: "Metal", label_am: "ብረት", value: "metal" },
              { label: "Glass", label_am: "መስታወት", value: "glass" },
              { label: "Fabric", label_am: "ጨርቅ", value: "fabric" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Dimensions (cm)",
            name_am: "ልኬቶች (ሳ.ሜ)",
            slug: "dimensions",
          },
        ],
      },
      {
        name: "Home Decor",
        name_am: "የቤት ማስጌጫዎች",
        slug: "home-decor",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Wall Art", label_am: "የግድግዳ ሥዕል", value: "wall-art" },
              { label: "Vase", label_am: "አበባ ማስቀመጫ", value: "vase" },
              { label: "Candle", label_am: "ሻማ", value: "candle" },
              { label: "Rug", label_am: "ምንጣፍ", value: "rug" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Lighting",
        name_am: "መብራቶች",
        slug: "lighting",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              {
                label: "Ceiling Light",
                label_am: "ጣሪያ መብራት",
                value: "ceiling",
              },
              { label: "Floor Lamp", label_am: "ወለል መብራት", value: "floor" },
              { label: "Table Lamp", label_am: "ጠረጴዛ መብራት", value: "table" },
              { label: "Wall Light", label_am: "ግድግዳ መብራት", value: "wall" },
            ],
          },
        ],
      },
      {
        name: "Home Appliances",
        name_am: "የቤት ኤሌክትሮኒክስ",
        slug: "home-appliances",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              {
                label: "Refrigerator",
                label_am: "ማቀዝቀዣ",
                value: "refrigerator",
              },
              {
                label: "Washing Machine",
                label_am: "ማጠቢያ ማሽን",
                value: "washing-machine",
              },
              { label: "Air Conditioner", label_am: "ኤር ኮንዲሽነር", value: "ac" },
              {
                label: "Vacuum Cleaner",
                label_am: "ቫኩም ክሊነር",
                value: "vacuum",
              },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Kitchen Appliances",
        name_am: "የወጥ ቤት ኤሌክትሮኒክስ",
        slug: "kitchen-appliances",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Microwave", label_am: "ማይክሮዌቭ", value: "microwave" },
              { label: "Oven", label_am: "ምድጃ", value: "oven" },
              { label: "Dishwasher", label_am: "ዕቃ ማጠቢያ", value: "dishwasher" },
              { label: "Blender", label_am: "ብሌንደር", value: "blender" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Cookware & Kitchenware",
        name_am: "የወጥ ቤት እቃዎች",
        slug: "cookware-kitchenware",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Material",
            name_am: "ቁሳቁስ",
            slug: "material",
            options: [
              {
                label: "Stainless Steel",
                label_am: "ስቴይንለስ ስቲል",
                value: "stainless",
              },
              { label: "Non-Stick", label_am: "ኖን-ስቲክ", value: "non-stick" },
              { label: "Cast Iron", label_am: "ካስት አይረን", value: "cast-iron" },
              { label: "Ceramic", label_am: "ሴራሚክ", value: "ceramic" },
            ],
          },
        ],
      },
      {
        name: "Storage & Organization",
        name_am: "ማስቀመጫዎች",
        slug: "storage-organization",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Shelving", label_am: "መደርደሪያ", value: "shelf" },
              { label: "Cabinet", label_am: "ካቢኔ", value: "cabinet" },
              { label: "Basket", label_am: "ቅርጫት", value: "basket" },
              { label: "Box", label_am: "ሳጥን", value: "box" },
            ],
          },
        ],
      },
      {
        name: "Cleaning Equipment",
        name_am: "የጽዳት እቃዎች",
        slug: "cleaning-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Vacuum", label_am: "ቫኩም", value: "vacuum" },
              { label: "Mop", label_am: "ሞፕ", value: "mop" },
              { label: "Brush", label_am: "ብሩሽ", value: "brush" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Garden Supplies",
        name_am: "የአትክልት ስፍራ እቃዎች",
        slug: "garden-supplies",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Lawn Mower", label_am: "ሣር ቆራጭ", value: "mower" },
              {
                label: "Gardening Tool",
                label_am: "የአትክልት መሳሪያ",
                value: "tool",
              },
              { label: "Potted Plant", label_am: "የድስት ተክል", value: "plant" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Mattresses",
        name_am: "ፍራሾች",
        slug: "mattresses",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Size",
            name_am: "መጠን",
            slug: "size",
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              {
                label: "Memory Foam",
                label_am: "ሜሞሪ ፎም",
                value: "memory-foam",
              },
              {
                label: "Innerspring",
                label_am: "ኢነርስፕሪንግ",
                value: "innerspring",
              },
              { label: "Hybrid", label_am: "ሃይብሪድ", value: "hybrid" },
              { label: "Latex", label_am: "ላቴክስ", value: "latex" },
            ],
          },
        ],
      },
      {
        name: "Curtains & Blinds",
        name_am: "መጋረጃዎች",
        slug: "curtains-blinds",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Dimensions (width x length)",
            name_am: "ልኬቶች (ስፋት x ርዝመት)",
            slug: "dimensions",
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Curtain", label_am: "መጋረጃ", value: "curtain" },
              { label: "Blind", label_am: "ብሊንድ", value: "blind" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Fashion",
    name_am: "ፋሽን",
    slug: "fashion",
    color: "#EC4899",
    attributes: [
      {
        blockType: "selectFilter",
        name: "Condition",
        name_am: "ሁኔታ",
        slug: "condition",
        options: [
          { label: "New", label_am: "አዲስ", value: "new" },
          { label: "Used", label_am: "ያገለገለ", value: "used" },
        ],
      },
    ],
    subcategories: [
      {
        name: "Women's Clothing",
        name_am: "የሴቶች ልብሶች",
        slug: "womens-clothing",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Size",
            name_am: "መጠን",
            slug: "size",
            options: [
              { label: "S", label_am: "ኤስ", value: "s" },
              { label: "M", label_am: "ኤም", value: "m" },
              { label: "L", label_am: "ኤል", value: "l" },
              { label: "XL", label_am: "ኤክስ ኤል", value: "xl" },
            ],
          },
        ],
      },
      {
        name: "Men's Clothing",
        name_am: "የወንዶች ልብሶች",
        slug: "mens-clothing",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Size",
            name_am: "መጠን",
            slug: "size",
            options: [
              { label: "S", label_am: "ኤስ", value: "s" },
              { label: "M", label_am: "ኤም", value: "m" },
              { label: "L", label_am: "ኤል", value: "l" },
              { label: "XL", label_am: "ኤክስ ኤል", value: "xl" },
              { label: "XXL", label_am: "ኤክስኤክስ ኤል", value: "xxl" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Clothing Type",
            name_am: "የልብስ አይነት",
            slug: "clothing-type",
            options: [
              { label: "Shirt", label_am: "ሸሚዝ", value: "shirt" },
              { label: "T-Shirt", label_am: "ቲሸርት", value: "t-shirt" },
              { label: "Jeans", label_am: "ጂንስ", value: "jeans" },
              { label: "Jacket", label_am: "ጃኬት", value: "jacket" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Children's Clothing",
        name_am: "የልጆች ልብሶች",
        slug: "childrens-clothing",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Size",
            name_am: "መጠን",
            slug: "size",
            options: [
              { label: "0-3 months", label_am: "0-3 ወር", value: "0-3m" },
              { label: "3-6 months", label_am: "3-6 ወር", value: "3-6m" },
              { label: "6-12 months", label_am: "6-12 ወር", value: "6-12m" },
              { label: "1-2 years", label_am: "1-2 አመት", value: "1-2y" },
              { label: "3-5 years", label_am: "3-5 አመት", value: "3-5y" },
              { label: "6-8 years", label_am: "6-8 አመት", value: "6-8y" },
              { label: "9-12 years", label_am: "9-12 አመት", value: "9-12y" },
            ],
          },
        ],
      },
      {
        name: "Shoes",
        name_am: "ጫማዎች",
        slug: "shoes",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Size (EU)",
            name_am: "መጠን (ኢዩ)",
            slug: "size",
            options: [
              { label: "36", label_am: "36", value: "36" },
              { label: "37", label_am: "37", value: "37" },
              { label: "38", label_am: "38", value: "38" },
              { label: "39", label_am: "39", value: "39" },
              { label: "40", label_am: "40", value: "40" },
              { label: "41", label_am: "41", value: "41" },
              { label: "42", label_am: "42", value: "42" },
              { label: "43", label_am: "43", value: "43" },
              { label: "44", label_am: "44", value: "44" },
              { label: "45", label_am: "45", value: "45" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Gender",
            name_am: "ፆታ",
            slug: "gender",
            options: [
              { label: "Men", label_am: "ወንድ", value: "men" },
              { label: "Women", label_am: "ሴት", value: "women" },
              { label: "Unisex", label_am: "ሁለቱም", value: "unisex" },
              { label: "Kids", label_am: "ልጆች", value: "kids" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Shoe Type",
            name_am: "የጫማ አይነት",
            slug: "shoe-type",
            options: [
              { label: "Sneakers", label_am: "ስኒከር", value: "sneakers" },
              { label: "Boots", label_am: "ቡት", value: "boots" },
              { label: "Sandals", label_am: "ሳንዳል", value: "sandals" },
              { label: "Formal", label_am: "ፎርማል", value: "formal" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Bags",
        name_am: "ቦርሳዎች",
        slug: "bags",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Backpack", label_am: "ባክፓክ", value: "backpack" },
              { label: "Handbag", label_am: "የእጅ ቦርሳ", value: "handbag" },
              {
                label: "Shoulder Bag",
                label_am: "የትከሻ ቦርሳ",
                value: "shoulder",
              },
              { label: "Tote", label_am: "ቶት", value: "tote" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Watches",
        name_am: "ሰዓቶች",
        slug: "watches",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Brand",
            name_am: "ብራንድ",
            slug: "brand",
            options: [
              { label: "Casio", label_am: "ካሲዮ", value: "casio" },
              { label: "Seiko", label_am: "ሴይኮ", value: "seiko" },
              { label: "Rolex", label_am: "ሮሌክስ", value: "rolex" },
              { label: "Fossil", label_am: "ፎሲል", value: "fossil" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Analog", label_am: "አናሎግ", value: "analog" },
              { label: "Digital", label_am: "ዲጂታል", value: "digital" },
              {
                label: "Smartwatch",
                label_am: "ስማርት ሰዓት",
                value: "smartwatch",
              },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Jewelry",
        name_am: "ጌጣጌጥ",
        slug: "jewelry",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Necklace", label_am: "አንገት ጌጥ", value: "necklace" },
              { label: "Ring", label_am: "ቀለበት", value: "ring" },
              { label: "Earring", label_am: "የጆሮ ጌጥ", value: "earring" },
              { label: "Bracelet", label_am: "አምባር", value: "bracelet" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Material",
            name_am: "ቁሳቁስ",
            slug: "material",
            options: [
              { label: "Gold", label_am: "ወርቅ", value: "gold" },
              { label: "Silver", label_am: "ብር", value: "silver" },
              {
                label: "Stainless Steel",
                label_am: "ስቴይንለስ ስቲል",
                value: "stainless",
              },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Underwear & Lingerie",
        name_am: "የውስጥ ልብሶች",
        slug: "underwear-lingerie",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Size",
            name_am: "መጠን",
            slug: "size",
            options: [
              { label: "S", label_am: "ኤስ", value: "s" },
              { label: "M", label_am: "ኤም", value: "m" },
              { label: "L", label_am: "ኤል", value: "l" },
              { label: "XL", label_am: "ኤክስ ኤል", value: "xl" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Gender",
            name_am: "ፆታ",
            slug: "gender",
            options: [
              { label: "Men", label_am: "ወንድ", value: "men" },
              { label: "Women", label_am: "ሴት", value: "women" },
            ],
          },
        ],
      },
      {
        name: "Traditional Wear",
        name_am: "የባህል ልብሶች",
        slug: "traditional-wear",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Size",
            name_am: "መጠን",
            slug: "size",
            options: [
              { label: "S", label_am: "ኤስ", value: "s" },
              { label: "M", label_am: "ኤም", value: "m" },
              { label: "L", label_am: "ኤል", value: "l" },
              { label: "XL", label_am: "ኤክስ ኤል", value: "xl" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Gender",
            name_am: "ፆታ",
            slug: "gender",
            options: [
              { label: "Men", label_am: "ወንድ", value: "men" },
              { label: "Women", label_am: "ሴት", value: "women" },
            ],
          },
        ],
      },
      {
        name: "Fashion Accessories",
        name_am: "የፋሽን መለዋወጫዎች",
        slug: "fashion-accessories",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Belt", label_am: "ቀበቶ", value: "belt" },
              { label: "Scarf", label_am: "ስካርፍ", value: "scarf" },
              { label: "Hat", label_am: "ኮፍያ", value: "hat" },
              {
                label: "Sunglasses",
                label_am: "ጸሐይ መነጽር",
                value: "sunglasses",
              },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Beauty & Personal Care",
    name_am: "ውበት እና የግል እንክብካቤ",
    slug: "beauty-personal-care",
    color: "#F472B6",
    subcategories: [
      {
        name: "Makeup",
        name_am: "ሜካፕ",
        slug: "makeup",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Lipstick", label_am: "ሊፕስቲክ", value: "lipstick" },
              { label: "Foundation", label_am: "ፋውንዴሽን", value: "foundation" },
              { label: "Mascara", label_am: "ማስካራ", value: "mascara" },
              { label: "Eyeshadow", label_am: "አይሻዶው", value: "eyeshadow" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Skincare",
        name_am: "የቆዳ እንክብካቤ",
        slug: "skincare",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              {
                label: "Moisturizer",
                label_am: "ሞይስቸራይዘር",
                value: "moisturizer",
              },
              { label: "Cleanser", label_am: "ክሊንዘር", value: "cleanser" },
              { label: "Sunscreen", label_am: "ሰንስክሪን", value: "sunscreen" },
              { label: "Serum", label_am: "ሴረም", value: "serum" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Hair Care",
        name_am: "የፀጉር እንክብካቤ",
        slug: "hair-care",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Shampoo", label_am: "ሻምፑ", value: "shampoo" },
              {
                label: "Conditioner",
                label_am: "ኮንዲሽነር",
                value: "conditioner",
              },
              { label: "Hair Oil", label_am: "የፀጉር ዘይት", value: "oil" },
              { label: "Hair Tool", label_am: "ፀጉር መሳሪያ", value: "tool" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Fragrances",
        name_am: "ሽቶዎች",
        slug: "fragrances",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Perfume", label_am: "ፐርፉም", value: "perfume" },
              { label: "Cologne", label_am: "ኮሎኝ", value: "cologne" },
              {
                label: "Body Spray",
                label_am: "ሰውነት ስፕሬ",
                value: "body-spray",
              },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Body Care",
        name_am: "የሰውነት እንክብካቤ",
        slug: "body-care",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Lotion", label_am: "ሎሽን", value: "lotion" },
              {
                label: "Body Wash",
                label_am: "የሰውነት ማጠቢያ",
                value: "body-wash",
              },
              { label: "Deodorant", label_am: "ዲኦዶራንት", value: "deodorant" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Oral Care",
        name_am: "የአፍ እንክብካቤ",
        slug: "oral-care",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Toothbrush", label_am: "ጥርስ ብሩሽ", value: "toothbrush" },
              { label: "Toothpaste", label_am: "ጥርስ ሳሙና", value: "toothpaste" },
              { label: "Mouthwash", label_am: "አፍ ማጠቢያ", value: "mouthwash" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Beauty Tools",
        name_am: "የውበት መሳሪያዎች",
        slug: "beauty-tools",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              {
                label: "Hair Dryer",
                label_am: "ፀጉር ማድረቂያ",
                value: "hair-dryer",
              },
              {
                label: "Straightener",
                label_am: "ፀጉር ማስተካከያ",
                value: "straightener",
              },
              { label: "Shaver", label_am: "ምላጭ", value: "shaver" },
              {
                label: "Facial Roller",
                label_am: "ፊት ሮለር",
                value: "facial-roller",
              },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Wigs & Hair Extensions",
        name_am: "ዊግ እና አርቲፊሻል ጸጉር",
        slug: "wigs-hair-extensions",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Wig", label_am: "ዊግ", value: "wig" },
              { label: "Extensions", label_am: "ኤክስቴንሽን", value: "extensions" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Vitamins & Supplements",
        name_am: "ቫይታሚኖች",
        slug: "vitamins-supplements",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              {
                label: "Multivitamin",
                label_am: "ማልቲቫይታሚን",
                value: "multivitamin",
              },
              { label: "Protein", label_am: "ፕሮቲን", value: "protein" },
              { label: "Herbal", label_am: "እፅዋት", value: "herbal" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
      {
        name: "Sexual Wellness",
        name_am: "የወሲብ ጤንነት",
        slug: "sexual-wellness",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Condoms", label_am: "ኮንዶም", value: "condoms" },
              { label: "Lubricants", label_am: "ሉብሪካንት", value: "lubricants" },
              { label: "Toys", label_am: "አሻንጉሊቶች", value: "toys" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [{ label: "New", label_am: "አዲስ", value: "new" }],
          },
        ],
      },
      {
        name: "Massage Equipment",
        name_am: "የማሳጅ እቃዎች",
        slug: "massage-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Massager", label_am: "ማሳጅ ማሽን", value: "massager" },
              { label: "Massage Chair", label_am: "ማሳጅ ወንበር", value: "chair" },
              { label: "Roller", label_am: "ሮለር", value: "roller" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Services",
    name_am: "አገልግሎቶች",
    slug: "services",
    color: "#14B8A6",
    subcategories: [
      {
        name: "Automotive Services",
        name_am: "የመኪና አገልግሎቶች",
        slug: "automotive-services",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Service Type",
            name_am: "የአገልግሎት አይነት",
            slug: "service-type",
            options: [
              { label: "Repair", label_am: "ጥገና", value: "repair" },
              { label: "Maintenance", label_am: "ጥገና", value: "maintenance" },
              { label: "Towing", label_am: "መጎተት", value: "towing" },
              { label: "Car Wash", label_am: "የመኪና ማጠቢያ", value: "car-wash" },
            ],
          },
        ],
      },
      {
        name: "Building & Construction Services",
        name_am: "የግንባታ አገልግሎቶች",
        slug: "building-construction-services",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Service Type",
            name_am: "የአገልግሎት አይነት",
            slug: "service-type",
            options: [
              {
                label: "Architecture",
                label_am: "አርክቴክቸር",
                value: "architecture",
              },
              {
                label: "Construction",
                label_am: "ግንባታ",
                value: "construction",
              },
              { label: "Renovation", label_am: "እድሳት", value: "renovation" },
              {
                label: "Interior Design",
                label_am: "የውስጥ ዲዛይን",
                value: "interior",
              },
            ],
          },
        ],
      },
      {
        name: "IT & Computer Services",
        name_am: "የአይቲ እና ኮምፒውተር አገልግሎቶች",
        slug: "it-computer-services",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Service Type",
            name_am: "የአገልግሎት አይነት",
            slug: "service-type",
            options: [
              { label: "Repair", label_am: "ጥገና", value: "repair" },
              { label: "Networking", label_am: "ኔትወርክ", value: "networking" },
              {
                label: "Software Development",
                label_am: "ሶፍትዌር ልማት",
                value: "software",
              },
              {
                label: "Data Recovery",
                label_am: "ዳታ ሪከቨሪ",
                value: "data-recovery",
              },
            ],
          },
        ],
      },
      {
        name: "Repair Services",
        name_am: "የጥገና አገልግሎቶች",
        slug: "repair-services",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Service Type",
            name_am: "የአገልግሎት አይነት",
            slug: "service-type",
            options: [
              {
                label: "Electronics",
                label_am: "ኤሌክትሮኒክስ",
                value: "electronics",
              },
              {
                label: "Appliances",
                label_am: "ኤሌክትሮኒክስ",
                value: "appliances",
              },
              {
                label: "Mobile Phones",
                label_am: "ሞባይል ስልኮች",
                value: "mobile",
              },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Cleaning Services",
        name_am: "የጽዳት አገልግሎቶች",
        slug: "cleaning-services",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Service Type",
            name_am: "የአገልግሎት አይነት",
            slug: "service-type",
            options: [
              { label: "Residential", label_am: "መኖሪያ", value: "residential" },
              { label: "Commercial", label_am: "ንግድ", value: "commercial" },
              { label: "Carpet", label_am: "ምንጣፍ", value: "carpet" },
              { label: "Window", label_am: "መስኮት", value: "window" },
            ],
          },
        ],
      },
      {
        name: "Legal Services",
        name_am: "የህግ አገልግሎቶች",
        slug: "legal-services",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Service Type",
            name_am: "የአገልግሎት አይነት",
            slug: "service-type",
            options: [
              { label: "Family Law", label_am: "የቤተሰብ ህግ", value: "family" },
              { label: "Business Law", label_am: "የንግድ ህግ", value: "business" },
              {
                label: "Criminal Law",
                label_am: "የወንጀል ህግ",
                value: "criminal",
              },
              {
                label: "Real Estate",
                label_am: "ሪል እስቴት",
                value: "real-estate",
              },
            ],
          },
        ],
      },
      {
        name: "Financial Services",
        name_am: "የፋይናንስ አገልግሎቶች",
        slug: "financial-services",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Service Type",
            name_am: "የአገልግሎት አይነት",
            slug: "service-type",
            options: [
              { label: "Accounting", label_am: "አካውንቲንግ", value: "accounting" },
              { label: "Tax", label_am: "ታክስ", value: "tax" },
              { label: "Insurance", label_am: "ኢንሹራንስ", value: "insurance" },
              {
                label: "Investment",
                label_am: "ኢንቨስትመንት",
                value: "investment",
              },
            ],
          },
        ],
      },
      {
        name: "Logistics & Delivery",
        name_am: "ትራንስፖርት እና ትእዛዞች ማድረስ",
        slug: "logistics-delivery",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Service Type",
            name_am: "የአገልግሎት አይነት",
            slug: "service-type",
            options: [
              { label: "Courier", label_am: "ኩሪየር", value: "courier" },
              { label: "Freight", label_am: "ጭነት", value: "freight" },
              { label: "Moving", label_am: "ማንቀሳቀስ", value: "moving" },
              { label: "Storage", label_am: "ማከማቻ", value: "storage" },
            ],
          },
        ],
      },
      {
        name: "Travel & Tours",
        name_am: "ጉዞ እና ጉብኝት",
        slug: "travel-tours",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Service Type",
            name_am: "የአገልግሎት አይነት",
            slug: "service-type",
            options: [
              {
                label: "Flight Booking",
                label_am: "አውሮፕላን ቲኬት",
                value: "flight",
              },
              { label: "Hotel Booking", label_am: "ሆቴል ቦኪንግ", value: "hotel" },
              { label: "Tour Package", label_am: "ጉብኝት ፓኬጅ", value: "tour" },
              { label: "Car Rental", label_am: "መኪና ኪራይ", value: "car-rental" },
            ],
          },
        ],
      },
      {
        name: "Event & Catering Services",
        name_am: "የዝግጅት እና የምግብ አገልግሎቶች",
        slug: "event-catering-services",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Service Type",
            name_am: "የአገልግሎት አይነት",
            slug: "service-type",
            options: [
              { label: "Catering", label_am: "ምግብ አቅርቦት", value: "catering" },
              {
                label: "Event Planning",
                label_am: "ዝግጅት ማቀድ",
                value: "planning",
              },
              { label: "Decoration", label_am: "ማስጌጥ", value: "decoration" },
              {
                label: "Entertainment",
                label_am: "መዝናኛ",
                value: "entertainment",
              },
            ],
          },
        ],
      },
      {
        name: "Photography & Videography",
        name_am: "ፎቶግራፍ እና ቪዲዮ",
        slug: "photography-videography",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Service Type",
            name_am: "የአገልግሎት አይነት",
            slug: "service-type",
            options: [
              { label: "Wedding", label_am: "ሰርግ", value: "wedding" },
              { label: "Portrait", label_am: "ፖርትሬት", value: "portrait" },
              { label: "Event", label_am: "ዝግጅት", value: "event" },
              { label: "Commercial", label_am: "ንግድ", value: "commercial" },
            ],
          },
        ],
      },
      {
        name: "Health & Beauty Services",
        name_am: "የጤና እና የውበት አገልግሎቶች",
        slug: "health-beauty-services",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Service Type",
            name_am: "የአገልግሎት አይነት",
            slug: "service-type",
            options: [
              { label: "Hair Salon", label_am: "ፀጉር ሳሎን", value: "hair" },
              { label: "Nail Salon", label_am: "ጥፍር ሳሎን", value: "nail" },
              { label: "Massage", label_am: "ማሳጅ", value: "massage" },
              { label: "Fitness", label_am: "ፊትነስ", value: "fitness" },
            ],
          },
        ],
      },
      {
        name: "Fitness & Personal Training",
        name_am: "የአካል ብቃት አገልግሎቶች",
        slug: "fitness-personal-training",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Service Type",
            name_am: "የአገልግሎት አይነት",
            slug: "service-type",
            options: [
              {
                label: "Personal Trainer",
                label_am: "ግላዊ አሰልጣኝ",
                value: "trainer",
              },
              { label: "Gym Membership", label_am: "ጂም አባልነት", value: "gym" },
              { label: "Yoga", label_am: "ዮጋ", value: "yoga" },
              { label: "Nutrition", label_am: "አመጋገብ", value: "nutrition" },
            ],
          },
        ],
      },
      {
        name: "Pet Services",
        name_am: "የእንስሳት እንክብካቤ",
        slug: "pet-services",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Service Type",
            name_am: "የአገልግሎት አይነት",
            slug: "service-type",
            options: [
              { label: "Grooming", label_am: "ፀጉር መቁረጥ", value: "grooming" },
              { label: "Boarding", label_am: "ማሳደግ", value: "boarding" },
              { label: "Training", label_am: "ማሰልጠን", value: "training" },
              { label: "Veterinary", label_am: "የእንስሳት ህክምና", value: "vet" },
            ],
          },
        ],
      },
      {
        name: "Educational Services",
        name_am: "የትምህርት አገልግሎቶች",
        slug: "educational-services",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Service Type",
            name_am: "የአገልግሎት አይነት",
            slug: "service-type",
            options: [
              { label: "Tutoring", label_am: "ማጠናከሪያ", value: "tutoring" },
              {
                label: "Language Classes",
                label_am: "የቋንቋ ክፍል",
                value: "language",
              },
              { label: "Test Prep", label_am: "ፈተና ዝግጅት", value: "test-prep" },
              {
                label: "Online Courses",
                label_am: "ኦንላይን ኮርሶች",
                value: "online",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Repair & Construction Tools",
    name_am: "የጥገና እና ግንባታ እቃዎች",
    slug: "repair-construction",
    color: "#B45309",
    subcategories: [
      {
        name: "Power Tools",
        name_am: "የኤሌክትሪክ መሳሪያዎች",
        slug: "power-tools",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Drill", label_am: "ድሪል", value: "drill" },
              { label: "Saw", label_am: "መጋዝ", value: "saw" },
              { label: "Sander", label_am: "ሳንደር", value: "sander" },
              { label: "Grinder", label_am: "ግራይንደር", value: "grinder" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Power Source",
            name_am: "የኃይል ምንጭ",
            slug: "power-source",
            options: [
              { label: "Corded", label_am: "በኬብል", value: "corded" },
              { label: "Cordless", label_am: "ባትሪ", value: "cordless" },
            ],
          },
        ],
      },
      {
        name: "Hand Tools",
        name_am: "የእጅ መሳሪያዎች",
        slug: "hand-tools",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Hammer", label_am: "መዶሻ", value: "hammer" },
              {
                label: "Screwdriver",
                label_am: "ስክሪው ድራይቨር",
                value: "screwdriver",
              },
              { label: "Wrench", label_am: "ረንጅ", value: "wrench" },
              { label: "Pliers", label_am: "ፕላየር", value: "pliers" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Electrical Equipment",
        name_am: "የኤሌክትሪክ እቃዎች",
        slug: "electrical-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Wire", label_am: "ሽቦ", value: "wire" },
              { label: "Switch", label_am: "ስዊች", value: "switch" },
              { label: "Outlet", label_am: "አውትሌት", value: "outlet" },
              { label: "Panel", label_am: "ፓነል", value: "panel" },
            ],
          },
        ],
      },
      {
        name: "Plumbing Equipment",
        name_am: "የቧንቧ እቃዎች",
        slug: "plumbing-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Pipe", label_am: "ቧንቧ", value: "pipe" },
              { label: "Fitting", label_am: "ፊቲንግ", value: "fitting" },
              { label: "Valve", label_am: "ቫልቭ", value: "valve" },
              { label: "Toilet", label_am: "ሽንት ቤት", value: "toilet" },
            ],
          },
        ],
      },
      {
        name: "Building Materials",
        name_am: "የግንባታ እቃዎች",
        slug: "building-materials",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Cement", label_am: "ሲሚንቶ", value: "cement" },
              { label: "Brick", label_am: "ጡብ", value: "brick" },
              { label: "Wood", label_am: "እንጨት", value: "wood" },
              { label: "Steel", label_am: "ብረት", value: "steel" },
            ],
          },
        ],
      },
      {
        name: "Paint & Coatings",
        name_am: "ቀለም",
        slug: "paint-coatings",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Interior", label_am: "የውስጥ", value: "interior" },
              { label: "Exterior", label_am: "የውጭ", value: "exterior" },
              { label: "Primer", label_am: "ፕራይመር", value: "primer" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Color",
            name_am: "ቀለም",
            slug: "color",
          },
        ],
      },
      {
        name: "Roofing Materials",
        name_am: "የጣሪያ እቃዎች",
        slug: "roofing-materials",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Corrugated", label_am: "ኮርጌትድ", value: "corrugated" },
              { label: "Tile", label_am: "ታይል", value: "tile" },
              { label: "Shingle", label_am: "ሺንግል", value: "shingle" },
            ],
          },
        ],
      },
      {
        name: "Flooring Materials",
        name_am: "የወለል ንጣፎች",
        slug: "flooring-materials",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Tile", label_am: "ታይል", value: "tile" },
              { label: "Wood", label_am: "እንጨት", value: "wood" },
              { label: "Laminate", label_am: "ላሚኔት", value: "laminate" },
              { label: "Carpet", label_am: "ምንጣፍ", value: "carpet" },
            ],
          },
        ],
      },
      {
        name: "Welding Equipment",
        name_am: "የብየዳ መሳሪያዎች",
        slug: "welding-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Welder", label_am: "ዌልደር", value: "welder" },
              { label: "Helmet", label_am: "ሄልመት", value: "helmet" },
              { label: "Electrode", label_am: "ኤሌክትሮድ", value: "electrode" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Generators",
        name_am: "ጀነሬተሮች",
        slug: "generators",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Power (kW)",
            name_am: "ኃይል (ኪ.ወ)",
            slug: "power",
            dataType: "number",
          },
          {
            blockType: "selectFilter",
            name: "Fuel Type",
            name_am: "የነዳጅ አይነት",
            slug: "fuel-type",
            options: [
              { label: "Diesel", label_am: "ናፍጣ", value: "diesel" },
              { label: "Petrol", label_am: "ቤንዚን", value: "petrol" },
            ],
          },
        ],
      },
      {
        name: "Water Pumps",
        name_am: "የውሃ ፓምፖች",
        slug: "water-pumps",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              {
                label: "Submersible",
                label_am: "ሱብመርሲብል",
                value: "submersible",
              },
              { label: "Surface", label_am: "ሰርፌስ", value: "surface" },
            ],
          },
        ],
      },
      {
        name: "Safety Equipment",
        name_am: "የደህንነት መሳሪያዎች",
        slug: "safety-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Helmet", label_am: "ሄልመት", value: "helmet" },
              { label: "Gloves", label_am: "ጓንት", value: "gloves" },
              { label: "Harness", label_am: "ሃርነስ", value: "harness" },
              { label: "Vest", label_am: "ቬስት", value: "vest" },
            ],
          },
        ],
      },
      {
        name: "Scaffolding & Ladders",
        name_am: "መሰላሎች",
        slug: "scaffolding-ladders",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Ladder", label_am: "መሰላል", value: "ladder" },
              {
                label: "Scaffolding",
                label_am: "ስካፎልዲንግ",
                value: "scaffolding",
              },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Height (m)",
            name_am: "ከፍታ (ሜ)",
            slug: "height",
            dataType: "number",
          },
        ],
      },
    ],
  },
  {
    name: "Commercial Equipment & Tools",
    name_am: "የንግድ እቃዎች እና መሳሪያዎች",
    slug: "commercial-equipment-tools",
    color: "#374151",
    subcategories: [
      {
        name: "Manufacturing Equipment",
        name_am: "የማምረቻ ማሽኖች",
        slug: "manufacturing-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
          },
        ],
      },
      {
        name: "Restaurant Equipment",
        name_am: "የምግብ ቤት እቃዎች",
        slug: "restaurant-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Refrigerator", label_am: "ማቀዝቀዣ", value: "fridge" },
              { label: "Oven", label_am: "ምድጃ", value: "oven" },
              { label: "Mixer", label_am: "ማደባለቂያ", value: "mixer" },
              { label: "Fryer", label_am: "ፍራይ", value: "fryer" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Retail Store Equipment",
        name_am: "የሱቅ እቃዎች",
        slug: "retail-store-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Shelving", label_am: "መደርደሪያ", value: "shelving" },
              { label: "Display Case", label_am: "ማሳያ ካቢኔ", value: "display" },
              {
                label: "Cash Register",
                label_am: "ጥሬ ገንዘብ መመዝገቢያ",
                value: "register",
              },
              { label: "Shopping Cart", label_am: "የገበያ ጋሪ", value: "cart" },
            ],
          },
        ],
      },
      {
        name: "Medical Equipment",
        name_am: "የህክምና መሳሪያዎች",
        slug: "medical-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              {
                label: "Stethoscope",
                label_am: "ስቴቶስኮፕ",
                value: "stethoscope",
              },
              {
                label: "Blood Pressure Monitor",
                label_am: "የደም ግፊት መለኪያ",
                value: "bp",
              },
              { label: "Wheelchair", label_am: "ዊልቻ", value: "wheelchair" },
              { label: "Hospital Bed", label_am: "ሆስፒታል አልጋ", value: "bed" },
            ],
          },
        ],
      },
      {
        name: "Laboratory Equipment",
        name_am: "የላቦራቶሪ መሳሪያዎች",
        slug: "laboratory-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Microscope", label_am: "ማይክሮስኮፕ", value: "microscope" },
              { label: "Centrifuge", label_am: "ሴንትሪፉጅ", value: "centrifuge" },
              {
                label: "Spectrometer",
                label_am: "ስፔክትሮሜትር",
                value: "spectrometer",
              },
            ],
          },
        ],
      },
      {
        name: "Commercial Generators",
        name_am: "ትላልቅ ጀነሬተሮች",
        slug: "commercial-generators",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Power (kW)",
            name_am: "ኃይል (ኪ.ወ)",
            slug: "power",
            dataType: "number",
          },
          {
            blockType: "selectFilter",
            name: "Fuel Type",
            name_am: "የነዳጅ አይነት",
            slug: "fuel-type",
            options: [
              { label: "Diesel", label_am: "ናፍጣ", value: "diesel" },
              { label: "Natural Gas", label_am: "ተፈጥሯዊ ጋዝ", value: "gas" },
            ],
          },
        ],
      },
      {
        name: "Compressors",
        name_am: "ኮምፕሬሶሮች",
        slug: "compressors",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
          },
        ],
      },
      {
        name: "Packaging Equipment",
        name_am: "የማሸጊያ ማሽኖች",
        slug: "packaging-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
          },
        ],
      },
      {
        name: "POS Systems",
        name_am: "የካሽ እና ሽያጭ ማሽኖች",
        slug: "pos-systems",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Terminal", label_am: "ተርሚናል", value: "terminal" },
              { label: "Printer", label_am: "ፕሪንተር", value: "printer" },
              { label: "Scanner", label_am: "ስካነር", value: "scanner" },
            ],
          },
        ],
      },
      {
        name: "Heavy-Duty Tools",
        name_am: "ከባድ መሳሪያዎች",
        slug: "heavy-duty-tools",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
          },
        ],
      },
      {
        name: "Warehouse Equipment",
        name_am: "የመጋዘን እቃዎች",
        slug: "warehouse-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Forklift", label_am: "ፎርክሊፍት", value: "forklift" },
              {
                label: "Pallet Jack",
                label_am: "ፓሌት ጃክ",
                value: "pallet-jack",
              },
              { label: "Shelving", label_am: "መደርደሪያ", value: "shelving" },
              { label: "Rack", label_am: "ራክ", value: "rack" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Leisure & Activities",
    name_am: "መዝናኛ እና እንቅስቃሴዎች",
    slug: "leisure-activities",
    color: "#22C55E",
    subcategories: [
      {
        name: "Sports Equipment",
        name_am: "የስፖርት እቃዎች",
        slug: "sports-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Sport Type",
            name_am: "የስፖርት አይነት",
            slug: "sport",
            options: [
              { label: "Football", label_am: "እግር ኳስ", value: "football" },
              { label: "Basketball", label_am: "ቅርጫት ኳስ", value: "basketball" },
              { label: "Tennis", label_am: "ቴኒስ", value: "tennis" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Gym Equipment",
        name_am: "የጂም ማሽኖች",
        slug: "gym-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Treadmill", label_am: "ትሬድሚል", value: "treadmill" },
              { label: "Exercise Bike", label_am: "ብስክሌት", value: "bike" },
              { label: "Weight Bench", label_am: "ክብደት ቤንች", value: "bench" },
              { label: "Dumbbells", label_am: "ዳምቤል", value: "dumbbells" },
            ],
          },
        ],
      },
      {
        name: "Camping & Outdoor",
        name_am: "የካምፕ እና የውጪ እቃዎች",
        slug: "camping-outdoor",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Tent", label_am: "ድንኳን", value: "tent" },
              {
                label: "Sleeping Bag",
                label_am: "የመኝታ ከረጢት",
                value: "sleeping-bag",
              },
              { label: "Backpack", label_am: "ባክፓክ", value: "backpack" },
              { label: "Hiking Gear", label_am: "የእግር ጉዞ እቃ", value: "hiking" },
            ],
          },
        ],
      },
      {
        name: "Bicycles",
        name_am: "ብስክሌቶች",
        slug: "bicycles",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Mountain", label_am: "ማውንቴን", value: "mountain" },
              { label: "Road", label_am: "መንገድ", value: "road" },
              { label: "Hybrid", label_am: "ሃይብሪድ", value: "hybrid" },
              { label: "Electric", label_am: "ኤሌክትሪክ", value: "electric" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Frame Size",
            name_am: "የፍሬም መጠን",
            slug: "frame-size",
          },
        ],
      },
      {
        name: "Musical Instruments",
        name_am: "የሙዚቃ መሳሪያዎች",
        slug: "musical-instruments",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Guitar", label_am: "ጊታር", value: "guitar" },
              { label: "Piano", label_am: "ፒያኖ", value: "piano" },
              { label: "Drums", label_am: "ከበሮ", value: "drums" },
              { label: "Wind", label_am: "ንፋስ", value: "wind" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Books",
        name_am: "መጽሐፍት",
        slug: "books",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Author",
            name_am: "ደራሲ",
            slug: "author",
          },
          {
            blockType: "textFilter",
            name: "Genre",
            name_am: "ዘውግ",
            slug: "genre",
          },
        ],
      },
      {
        name: "Board Games",
        name_am: "የቦርድ ጨዋታዎች",
        slug: "board-games",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Game Type",
            name_am: "የጨዋታ አይነት",
            slug: "game-type",
          },
        ],
      },
      {
        name: "Art Supplies",
        name_am: "የስነ-ጥበብ እቃዎች",
        slug: "art-supplies",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Paint", label_am: "ቀለም", value: "paint" },
              { label: "Canvas", label_am: "ካንቫስ", value: "canvas" },
              { label: "Brushes", label_am: "ብሩሾች", value: "brushes" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Collectibles",
        name_am: "የሚሰበሰቡ እቃዎች",
        slug: "collectibles",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Category",
            name_am: "ምድብ",
            slug: "category",
          },
        ],
      },
      {
        name: "Party Supplies",
        name_am: "የፓርቲ እቃዎች",
        slug: "party-supplies",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Decoration", label_am: "ማስጌጫ", value: "decoration" },
              { label: "Tableware", label_am: "የጠረጴዛ እቃ", value: "tableware" },
              { label: "Balloon", label_am: "ፊኛ", value: "balloon" },
            ],
          },
        ],
      },
      {
        name: "Swimming Equipment",
        name_am: "የዋና እቃዎች",
        slug: "swimming-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Swimsuit", label_am: "የዋና ልብስ", value: "swimsuit" },
              { label: "Goggles", label_am: "መነጽር", value: "goggles" },
              { label: "Fins", label_am: "ፊን", value: "fins" },
              { label: "Pool", label_am: "ገንዳ", value: "pool" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Babies & Kids",
    name_am: "ለህፃናት እና ለልጆች",
    slug: "babies-kids",
    color: "#F97316",
    subcategories: [
      {
        name: "Baby Gear",
        name_am: "የህጻናት እቃዎች",
        slug: "baby-gear",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Carrier", label_am: "ተሸካሚ", value: "carrier" },
              { label: "Bouncer", label_am: "ቦውንሰር", value: "bouncer" },
              { label: "Playmat", label_am: "መጫወቻ ምንጣፍ", value: "playmat" },
            ],
          },
        ],
      },
      {
        name: "Strollers & Car Seats",
        name_am: "የህጻናት ጋሪዎች",
        slug: "strollers-car-seats",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Stroller", label_am: "ጋሪ", value: "stroller" },
              { label: "Car Seat", label_am: "የመኪና መቀመጫ", value: "car-seat" },
            ],
          },
        ],
      },
      {
        name: "Toys",
        name_am: "አሻንጉሊቶች",
        slug: "kids-toys",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Age Range",
            name_am: "የዕድሜ ክልል",
            slug: "age-range",
            options: [
              { label: "0-2", label_am: "0-2", value: "0-2" },
              { label: "3-5", label_am: "3-5", value: "3-5" },
              { label: "6-8", label_am: "6-8", value: "6-8" },
              { label: "9+", label_am: "9+", value: "9+" },
            ],
          },
        ],
      },
      {
        name: "Educational Toys",
        name_am: "አስተማሪ አሻንጉሊቶች",
        slug: "educational-toys",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Subject",
            name_am: "ትምህርት",
            slug: "subject",
            options: [
              { label: "Math", label_am: "ሂሳብ", value: "math" },
              { label: "Language", label_am: "ቋንቋ", value: "language" },
              { label: "Science", label_am: "ሳይንስ", value: "science" },
            ],
          },
        ],
      },
      {
        name: "Baby Clothing",
        name_am: "የህጻናት ልብሶች",
        slug: "baby-clothing",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Size",
            name_am: "መጠን",
            slug: "size",
            options: [
              { label: "Newborn", label_am: "አዲስ የተወለደ", value: "newborn" },
              { label: "0-3 months", label_am: "0-3 ወር", value: "0-3m" },
              { label: "3-6 months", label_am: "3-6 ወር", value: "3-6m" },
              { label: "6-12 months", label_am: "6-12 ወር", value: "6-12m" },
            ],
          },
        ],
      },
      {
        name: "Kids Shoes",
        name_am: "የልጆች ጫማዎች",
        slug: "kids-shoes",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "textFilter",
            name: "Size (EU)",
            name_am: "መጠን (ኢዩ)",
            slug: "size",
          },
        ],
      },
      {
        name: "Feeding Supplies",
        name_am: "የምግብ እቃዎች",
        slug: "feeding-supplies",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Bottle", label_am: "ጡት ጠርሙስ", value: "bottle" },
              {
                label: "High Chair",
                label_am: "ከፍተኛ ወንበር",
                value: "high-chair",
              },
              {
                label: "Breast Pump",
                label_am: "የጡት ፓምፕ",
                value: "breast-pump",
              },
            ],
          },
        ],
      },
      {
        name: "Diapers & Wipes",
        name_am: "ዳይፐር እና ዋይፕስ",
        slug: "diapers-wipes",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [{ label: "New", label_am: "አዲስ", value: "new" }],
          },
          {
            blockType: "textFilter",
            name: "Size",
            name_am: "መጠን",
            slug: "size",
          },
        ],
      },
      {
        name: "Baby Care Products",
        name_am: "የህጻናት እንክብካቤ",
        slug: "baby-care-products",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [{ label: "New", label_am: "አዲስ", value: "new" }],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Lotion", label_am: "ሎሽን", value: "lotion" },
              { label: "Shampoo", label_am: "ሻምፑ", value: "shampoo" },
              { label: "Diaper Cream", label_am: "ዳይፐር ክሬም", value: "cream" },
            ],
          },
        ],
      },
      {
        name: "Nursery Furniture",
        name_am: "የህጻናት ክፍል ፈርኒቸር",
        slug: "nursery-furniture",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Crib", label_am: "አልጋ", value: "crib" },
              {
                label: "Changing Table",
                label_am: "ለውጥ ጠረጴዛ",
                value: "changing-table",
              },
              { label: "Dresser", label_am: "የልብስ መደርደሪያ", value: "dresser" },
            ],
          },
        ],
      },
      {
        name: "School Supplies",
        name_am: "የትምህርት ቤት እቃዎች",
        slug: "school-supplies",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Notebook", label_am: "ማስታወሻ ደብተር", value: "notebook" },
              { label: "Pen", label_am: "ብዕር", value: "pen" },
              { label: "Backpack", label_am: "ባክፓክ", value: "backpack" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Food, Agriculture & Farming",
    name_am: "ምግብ፣ ግብርና እና እርሻ",
    slug: "food-agriculture-farming",
    color: "#16A34A",
    subcategories: [
      {
        name: "Farm Machinery",
        name_am: "የእርሻ ማሽኖች",
        slug: "farm-machinery",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Tractor", label_am: "ትራክተር", value: "tractor" },
              { label: "Harvester", label_am: "አጫጃ", value: "harvester" },
              { label: "Plow", label_am: "ማረሻ", value: "plow" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Tractors",
        name_am: "ትራክተሮች",
        slug: "tractors",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Horsepower (HP)",
            name_am: "ኃይል (ኤችፒ)",
            slug: "horsepower",
            dataType: "number",
          },
        ],
      },
      {
        name: "Irrigation Systems",
        name_am: "የመስኖ ውሃ ስርዓቶች",
        slug: "irrigation-systems",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Drip", label_am: "ጠብታ", value: "drip" },
              { label: "Sprinkler", label_am: "ርጭት", value: "sprinkler" },
              {
                label: "Center Pivot",
                label_am: "ሴንተር ፒቮት",
                value: "center-pivot",
              },
            ],
          },
        ],
      },
      {
        name: "Seeds & Seedlings",
        name_am: "ዘሮች እና ችግኞች",
        slug: "seeds-seedlings",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [{ label: "New", label_am: "አዲስ", value: "new" }],
          },
          {
            blockType: "textFilter",
            name: "Plant Type",
            name_am: "የእጽዋት አይነት",
            slug: "plant-type",
          },
        ],
      },
      {
        name: "Fertilizers",
        name_am: "ማዳበሪያዎች",
        slug: "fertilizers",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [{ label: "New", label_am: "አዲስ", value: "new" }],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Organic", label_am: "ኦርጋኒክ", value: "organic" },
              { label: "Chemical", label_am: "ኬሚካል", value: "chemical" },
            ],
          },
        ],
      },
      {
        name: "Animal Feed",
        name_am: "የእንስሳት መኖ",
        slug: "animal-feed",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [{ label: "New", label_am: "አዲስ", value: "new" }],
          },
          {
            blockType: "textFilter",
            name: "Animal Type",
            name_am: "የእንስሳ አይነት",
            slug: "animal-type",
          },
        ],
      },
      {
        name: "Livestock Equipment",
        name_am: "የእንስሳት እቃዎች",
        slug: "livestock-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Feeder", label_am: "መጋቢ", value: "feeder" },
              { label: "Waterer", label_am: "ውሃ ማጠጫ", value: "waterer" },
              { label: "Fencing", label_am: "አጥር", value: "fencing" },
            ],
          },
        ],
      },
      {
        name: "Poultry Equipment",
        name_am: "የዶሮ እርባታ እቃዎች",
        slug: "poultry-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Incubator", label_am: "ኢንኩቤተር", value: "incubator" },
              { label: "Brooder", label_am: "ብሩደር", value: "brooder" },
              { label: "Coop", label_am: "ዶሮ ቤት", value: "coop" },
            ],
          },
        ],
      },
      {
        name: "Greenhouse Equipment",
        name_am: "የግሪን ሃውስ እቃዎች",
        slug: "greenhouse-equipment",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Frame", label_am: "ፍሬም", value: "frame" },
              { label: "Covering", label_am: "ሽፋን", value: "covering" },
              {
                label: "Ventilation",
                label_am: "አየር ማናፈሻ",
                value: "ventilation",
              },
            ],
          },
        ],
      },
      {
        name: "Agricultural Tools",
        name_am: "የእርሻ መሳሪያዎች",
        slug: "agricultural-tools",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Shovel", label_am: "አፋር", value: "shovel" },
              { label: "Hoe", label_am: "መንጠቅ", value: "hoe" },
              { label: "Rake", label_am: "ራኬ", value: "rake" },
              { label: "Sickle", label_am: "ማጨጃ", value: "sickle" },
            ],
          },
        ],
      },
      {
        name: "Fresh Produce",
        name_am: "ትኩስ ምርቶች",
        slug: "fresh-produce",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [{ label: "Fresh", label_am: "ትኩስ", value: "fresh" }],
          },
          {
            blockType: "textFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
          },
        ],
      },
      {
        name: "Processed Food",
        name_am: "የታሸጉ ምግቦች",
        slug: "processed-food",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [{ label: "New", label_am: "አዲስ", value: "new" }],
          },
          {
            blockType: "textFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
          },
        ],
      },
      {
        name: "Beverages",
        name_am: "መጠጦች",
        slug: "beverages",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [{ label: "New", label_am: "አዲስ", value: "new" }],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Soft Drink", label_am: "ለስላሳ መጠጥ", value: "soft" },
              { label: "Juice", label_am: "ጭማቂ", value: "juice" },
              { label: "Water", label_am: "ውሃ", value: "water" },
              { label: "Alcoholic", label_am: "አልኮል", value: "alcohol" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Animals & Pets",
    name_am: "እንስሳት እና የቤት እንስሳት",
    slug: "animals-pets",
    color: "#A855F7",
    subcategories: [
      {
        name: "Dogs",
        name_am: "ውሾች",
        slug: "dogs",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Breed",
            name_am: "ዝርያ",
            slug: "breed",
            options: [
              { label: "Labrador", label_am: "ላብራዶር", value: "labrador" },
              {
                label: "German Shepherd",
                label_am: "ጀርመን ሼፈርድ",
                value: "german-shepherd",
              },
              { label: "Mixed", label_am: "ድብልቅ", value: "mixed" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Age (months)",
            name_am: "ዕድሜ (ወር)",
            slug: "age",
            dataType: "number",
          },
          {
            blockType: "selectFilter",
            name: "Gender",
            name_am: "ፆታ",
            slug: "gender",
            options: [
              { label: "Male", label_am: "ወንድ", value: "male" },
              { label: "Female", label_am: "ሴት", value: "female" },
            ],
          },
        ],
      },
      {
        name: "Cats",
        name_am: "ድመቶች",
        slug: "cats",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Breed",
            name_am: "ዝርያ",
            slug: "breed",
            options: [
              { label: "Persian", label_am: "ፐርሺያን", value: "persian" },
              { label: "Siamese", label_am: "ሲያሜዝ", value: "siamese" },
              { label: "Mixed", label_am: "ድብልቅ", value: "mixed" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Age (months)",
            name_am: "ዕድሜ (ወር)",
            slug: "age",
            dataType: "number",
          },
          {
            blockType: "selectFilter",
            name: "Gender",
            name_am: "ፆታ",
            slug: "gender",
            options: [
              { label: "Male", label_am: "ወንድ", value: "male" },
              { label: "Female", label_am: "ሴት", value: "female" },
            ],
          },
        ],
      },
      {
        name: "Birds",
        name_am: "ወፎች",
        slug: "birds",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Species",
            name_am: "ዝርያ",
            slug: "species",
            options: [
              { label: "Parrot", label_am: "በቀቀን", value: "parrot" },
              { label: "Canary", label_am: "ካናሪ", value: "canary" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Fish",
        name_am: "አሳ",
        slug: "fish",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Species",
            name_am: "ዝርያ",
            slug: "species",
            options: [
              { label: "Goldfish", label_am: "ወርቅ ዓሣ", value: "goldfish" },
              { label: "Tropical", label_am: "ትሮፒካል", value: "tropical" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Small Pets",
        name_am: "ትናንሽ እንስሳት",
        slug: "small-pets",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Rabbit", label_am: "ጥንቸል", value: "rabbit" },
              { label: "Hamster", label_am: "ሀምስተር", value: "hamster" },
              { label: "Guinea Pig", label_am: "ጊኒ ፒግ", value: "guinea-pig" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
      {
        name: "Farm Livestock",
        name_am: "የእርሻ እንስሳት",
        slug: "farm-livestock",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Cattle", label_am: "ከብት", value: "cattle" },
              { label: "Goat", label_am: "ፍየል", value: "goat" },
              { label: "Sheep", label_am: "በግ", value: "sheep" },
              { label: "Chicken", label_am: "ዶሮ", value: "chicken" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Age (months)",
            name_am: "ዕድሜ (ወር)",
            slug: "age",
            dataType: "number",
          },
        ],
      },
      {
        name: "Pet Food",
        name_am: "የእንስሳት ምግብ",
        slug: "pet-food",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [{ label: "New", label_am: "አዲስ", value: "new" }],
          },
          {
            blockType: "selectFilter",
            name: "Pet Type",
            name_am: "የእንስሳ አይነት",
            slug: "pet-type",
            options: [
              { label: "Dog", label_am: "ውሻ", value: "dog" },
              { label: "Cat", label_am: "ድመት", value: "cat" },
              { label: "Bird", label_am: "ወፍ", value: "bird" },
              { label: "Fish", label_am: "አሳ", value: "fish" },
            ],
          },
        ],
      },
      {
        name: "Pet Accessories",
        name_am: "የእንስሳት መለዋወጫዎች",
        slug: "pet-accessories",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Collar", label_am: "አንገትጌ", value: "collar" },
              { label: "Leash", label_am: "ማሰሪያ", value: "leash" },
              { label: "Toy", label_am: "አሻንጉሊት", value: "toy" },
              { label: "Bed", label_am: "አልጋ", value: "bed" },
            ],
          },
        ],
      },
      {
        name: "Pet Housing",
        name_am: "የእንስሳት መኖሪያ",
        slug: "pet-housing",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Cage", label_am: "ኬጅ", value: "cage" },
              { label: "Kennel", label_am: "ኬኔል", value: "kennel" },
              { label: "Aquarium", label_am: "አኳሪየም", value: "aquarium" },
            ],
          },
        ],
      },
      {
        name: "Aquariums",
        name_am: "አኳሪየም",
        slug: "aquariums",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [
              { label: "New", label_am: "አዲስ", value: "new" },
              { label: "Used", label_am: "ያገለገለ", value: "used" },
            ],
          },
          {
            blockType: "rangeFilter",
            name: "Capacity (liters)",
            name_am: "አቅም (ሊትር)",
            slug: "capacity",
            dataType: "number",
          },
        ],
      },
      {
        name: "Animal Health Products",
        name_am: "የእንስሳት ጤና እቃዎች",
        slug: "animal-health-products",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Condition",
            name_am: "ሁኔታ",
            slug: "condition",
            options: [{ label: "New", label_am: "አዲስ", value: "new" }],
          },
          {
            blockType: "selectFilter",
            name: "Type",
            name_am: "አይነት",
            slug: "type",
            options: [
              { label: "Vaccine", label_am: "ክትባት", value: "vaccine" },
              { label: "Vitamin", label_am: "ቫይታሚን", value: "vitamin" },
              { label: "Flea Treatment", label_am: "ቁንጫ ማከሚያ", value: "flea" },
            ],
          },
        ],
      },
      {
        name: "Breeding Services",
        name_am: "የማራባት አገልግሎቶች",
        slug: "breeding-services",
        attributes: [
          {
            blockType: "selectFilter",
            name: "Animal Type",
            name_am: "የእንስሳ አይነት",
            slug: "animal-type",
            options: [
              { label: "Dog", label_am: "ውሻ", value: "dog" },
              { label: "Cat", label_am: "ድመት", value: "cat" },
              { label: "Other", label_am: "ሌላ", value: "other" },
            ],
          },
        ],
      },
    ],
  },
];
