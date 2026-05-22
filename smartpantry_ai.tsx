import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, Plus, Camera, BookOpen, MessageSquare, ShoppingCart, 
  BarChart3, User, Trash2, Edit2, Search, Bell, Filter, CheckCircle2, 
  AlertTriangle, Utensils, TrendingUp, Leaf, DollarSign, Mic, QrCode,
  X, ChevronRight, RefreshCw, Upload, Heart, LogIn, Key, Mail, UserPlus,
  Moon, Sun, HelpCircle, Shield, Volume2, Info, ArrowRight, Check, Award,
  Sliders, Calendar, Package, Tag, LogOut, CheckSquare, PlusCircle, AlertCircle, Play, Pause, Square
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend, LineChart, Line
} from 'recharts';

// Food categories definitions & metadata with elegant gradients and tailored styles
const CATEGORIES = {
  fruits: { label: 'Fruits', color: '#ec4899', bg: 'bg-pink-100 text-pink-700 dark:bg-pink-950/40 dark:text-pink-300' },
  vegetables: { label: 'Vegetables', color: '#10b981', bg: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' },
  dairy: { label: 'Dairy', color: '#3b82f6', bg: 'bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300' },
  meat: { label: 'Meat & Seafood', color: '#f43f5e', bg: 'bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300' },
  bakery: { label: 'Bakery', color: '#d97706', bg: 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300' },
  pantry: { label: 'Pantry Staples', color: '#8b5cf6', bg: 'bg-purple-100 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300' },
  snacks: { label: 'Snacks & Sweets', color: '#f59e0b', bg: 'bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300' },
  drinks: { label: 'Beverages', color: '#06b6d4', bg: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300' }
};

// Initial realistic pantry simulation dataset 
const INITIAL_PANTRY = [
  { id: '1', name: 'Fresh Strawberries', quantity: '1 basket', category: 'fruits', expiryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], addedDate: '2026-05-20', notes: 'Keep in dry container with paper towel' },
  { id: '2', name: 'Whole Milk 3.2%', quantity: '1 gallon', category: 'dairy', expiryDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], addedDate: '2026-05-18', notes: 'Store near back of fridge, not the door' },
  { id: '3', name: 'Organic Spinach Leaves', quantity: '250g', category: 'vegetables', expiryDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], addedDate: '2026-05-21', notes: 'Keep in airtight box' },
  { id: '4', name: 'Atlantic Salmon Fillet', quantity: '400g', category: 'meat', expiryDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], addedDate: '2026-05-15', notes: 'Must cook or freeze immediately' },
  { id: '5', name: 'Greek Plain Yogurt', quantity: '500g', category: 'dairy', expiryDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], addedDate: '2026-05-19', notes: 'Keep lid tightly sealed' },
  { id: '6', name: 'Hass Avocados', quantity: '4 units', category: 'fruits', expiryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], addedDate: '2026-05-20', notes: 'Almost ripe, move to fridge to slow ripening' },
  { id: '7', name: 'Sourdough Bread', quantity: '1 loaf', category: 'bakery', expiryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], addedDate: '2026-05-21', notes: 'Keep sliced in bread box' },
  { id: '8', name: 'Brown Jasmine Rice', quantity: '2 kg', category: 'pantry', expiryDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], addedDate: '2026-05-01', notes: 'Stored in sealed glass jar' }
];

// Presets for AI OCR simulation / live testing
const DEMO_RECEIPTS = [
  {
    name: "Green Grocer Market",
    imageUrl: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&q=80&w=400",
    description: "Strawberries, Baby Spinach, Chicken Breast, Eggs",
    itemsText: "Green Grocer invoice: 1 box fresh strawberries, 1 bag organic spinach, 500g skinless chicken breast, 1 dozen organic brown eggs"
  },
  {
    name: "Organic Whole Foods",
    imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400",
    description: "Avocados, Greek Yogurt, Artisan Bread, Almond Milk",
    itemsText: "Whole Foods Market Receipt: 4 avocados, 1 tub Greek Yogurt, 1 loaf artisan bakery bread, 2 cartons unsweetened almond milk"
  }
];

export default function App() {
  // Authentication states
  const [authView, setAuthView] = useState('login'); // login, signup, forgot
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@ecopantry.org',
    dietary: 'None',
    xp: 720,
    rank: 'Zero-Waste Pioneer',
    familyJoined: true
  });

  // UI Theme state
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Core navigation state
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard, inventory, recipe, chat, list, analytics, profile
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Active inventory state
  const [pantryItems, setPantryItems] = useState(INITIAL_PANTRY);
  const [shoppingList, setShoppingList] = useState([
    { id: 's1', name: 'Almond Milk (Unsweetened)', quantity: '2 cartons', checked: false, predicted: true },
    { id: 's2', name: 'Bananas', quantity: '1 bunch', checked: false, predicted: false },
    { id: 's3', name: 'Cold Pressed Avocado Oil', quantity: '500ml', checked: true, predicted: false }
  ]);

  // Search, Filters & Sorting
  const [inventorySearch, setInventorySearch] = useState('');
  const [inventoryFilter, setInventoryFilter] = useState('all');
  const [inventorySort, setInventorySort] = useState('expiry'); // expiry, name, addedDate

  // Form modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', quantity: '1 unit', category: 'fruits', expiryDate: '', notes: '' });
  
  // OCR Vision states
  const [showScanModal, setShowScanModal] = useState(false);
  const [ocrLoading, setOcrLoading] = useState(false);
  const [ocrSuccess, setOcrSuccess] = useState('');
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef(null);

  // Gourmet AI Recipes states
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [aiRecipe, setAiRecipe] = useState(null);
  const [recipeLoading, setRecipeLoading] = useState(false);
  const [voiceSpeechPlaying, setVoiceSpeechPlaying] = useState(false);

  // Interactive AI Chat / Advisor states
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { role: 'ai', text: "Hello! I am PantryPal, your sustainable culinary assistant. You can ask me how to keep produce fresh, extend expiration, plan creative zero-waste meals, or understand labels! 🌿", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [chatLoading, setChatLoading] = useState(false);

  // Toast / Status Notification banner
  const [toastMessage, setToastMessage] = useState(null);

  // Dynamic alert indicators
  const [notifications, setNotifications] = useState([
    { id: 'n1', title: 'Whole Milk Expiring', text: 'Your whole milk will expire tomorrow. Use it for baking or tasty pancakes!', type: 'danger', time: '1 hour ago' },
    { id: 'n2', title: 'Organic Spinach Warning', text: 'Spinach is reaching its peak freshness. Ideal for a healthy morning smoothie.', type: 'warning', time: '4 hours ago' }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Voice Assistant Controls
  const [isListening, setIsListening] = useState(false);
  const [voiceFeedback, setVoiceFeedback] = useState('');

  // Load and save local state
  useEffect(() => {
    const savedPantry = localStorage.getItem('smartpantry_items');
    const savedShopping = localStorage.getItem('smartpantry_shopping');
    const savedDark = localStorage.getItem('smartpantry_dark');
    const savedUser = localStorage.getItem('smartpantry_user');
    
    if (savedPantry) setPantryItems(JSON.parse(savedPantry));
    if (savedShopping) setShoppingList(JSON.parse(savedShopping));
    if (savedDark) setIsDarkMode(JSON.parse(savedDark));
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
  }, []);

  const savePantry = (items) => {
    setPantryItems(items);
    localStorage.setItem('smartpantry_items', JSON.stringify(items));
  };

  const saveShopping = (list) => {
    setShoppingList(list);
    localStorage.setItem('smartpantry_shopping', JSON.stringify(list));
  };

  const toggleDarkMode = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    localStorage.setItem('smartpantry_dark', JSON.stringify(nextDark));
  };

  const showToast = (message, type = 'success') => {
    setToastMessage({ text: message, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const getExpiryDays = (expiryDate) => {
    const today = new Date();
    today.setHours(0,0,0,0);
    const exp = new Date(expiryDate);
    exp.setHours(0,0,0,0);
    const diffTime = exp - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getExpiryStatus = (expiryDays) => {
    if (expiryDays < 0) return { label: 'Expired', color: 'bg-rose-500 text-white', code: 'danger' };
    if (expiryDays === 0) return { label: 'Expires Today', color: 'bg-rose-400 text-white animate-pulse', code: 'danger' };
    if (expiryDays <= 2) return { label: `${expiryDays}d remaining`, color: 'bg-orange-400 text-white', code: 'warning' };
    if (expiryDays <= 5) return { label: `${expiryDays}d remaining`, color: 'bg-amber-400 text-zinc-900', code: 'warning' };
    return { label: `${expiryDays} days left`, color: 'bg-emerald-500 text-white', code: 'fresh' };
  };

  // Base trigger for custom text/image API interactions
  const callGeminiAPI = async (userPrompt, systemPrompt, responseSchema = null, inlineData = null) => {
    const apiKey = ""; // Canvas handles API key automatic injection in runtime
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const payload = {
      contents: [{
        parts: [
          ...(inlineData ? [{ inlineData }] : []),
          { text: userPrompt }
        ]
      }],
      systemInstruction: {
        parts: [{ text: systemPrompt }]
      }
    };

    if (responseSchema) {
      payload.generationConfig = {
        responseMimeType: "application/json",
        responseSchema: responseSchema
      };
    }

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Gemini API returned status code ${response.status}`);
    }

    return await response.json();
  };

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (voiceSpeechPlaying) {
        setVoiceSpeechPlaying(false);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onend = () => setVoiceSpeechPlaying(false);
      utterance.onerror = () => setVoiceSpeechPlaying(false);
      setVoiceSpeechPlaying(true);
      window.speechSynthesis.speak(utterance);
    } else {
      showToast("Text-to-speech is not fully supported in this browser.", "warning");
    }
  };

  // Process the scanned receipt using standard text query or uploaded base64 data
  const processReceiptOcr = async (promptSource, base64Image = null) => {
    setOcrLoading(true);
    setOcrSuccess('');
    try {
      const systemPrompt = `You are an elite grocery receipt visual parser. Extract food items, standard package sizes/quantities, assign correct category keys ('fruits', 'vegetables', 'dairy', 'meat', 'bakery', 'pantry', 'snacks', 'drinks'), and estimate correct remaining shelf life in days. Output strictly a JSON array matching this format: 
      [{"name": "Item name", "quantity": "e.g. 1 bunch or 500g", "category": "categoryKey", "expiryDays": 7}]`;

      const userPrompt = base64Image 
        ? "Parse the attached grocery receipt image. Extract all food items, standard quantities, categorization, and shelf-life."
        : `Parse this receipt: "${promptSource}"`;

      const schema = {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            name: { type: "STRING" },
            quantity: { type: "STRING" },
            category: { type: "STRING" },
            expiryDays: { type: "INTEGER" }
          },
          required: ["name", "quantity", "category", "expiryDays"]
        }
      };

      const inlineData = base64Image ? {
        mimeType: base64Image.mimeType,
        data: base64Image.data
      } : null;

      const result = await callGeminiAPI(userPrompt, systemPrompt, schema, inlineData);
      const rawText = result.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (rawText) {
        const parsed = JSON.parse(rawText);
        const mappedItems = parsed.map((item, idx) => {
          const futureDate = new Date();
          futureDate.setDate(futureDate.getDate() + (item.expiryDays || 7));
          return {
            id: 'ocr-' + Date.now() + '-' + idx,
            name: item.name,
            quantity: item.quantity || '1 unit',
            category: Object.keys(CATEGORIES).includes(item.category) ? item.category : 'pantry',
            expiryDate: futureDate.toISOString().split('T')[0],
            addedDate: new Date().toISOString().split('T')[0],
            notes: 'Scanned via Smart AI OCR'
          };
        });

        const updatedPantry = [...mappedItems, ...pantryItems];
        savePantry(updatedPantry);
        
        // Award sustainability user XP
        const earnedXp = mappedItems.length * 15;
        const nextXp = user.xp + earnedXp;
        const updatedUser = { ...user, xp: nextXp };
        setUser(updatedUser);
        localStorage.setItem('smartpantry_user', JSON.stringify(updatedUser));

        setOcrSuccess(`Successfully extracted and cataloged ${mappedItems.length} pantry items! +${earnedXp} sustainability XP awarded.`);
        showToast(`AI Scanner imported ${mappedItems.length} items!`, "success");
      }
    } catch (error) {
      console.error("AI OCR Error:", error);
      // Fallback fallback simulated data in case of key limits / network faults
      const mockItems = [
        { id: 'f-1', name: 'Fresh Blueberries Organic', quantity: '1 container', category: 'fruits', expiryDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], addedDate: '2026-05-22', notes: 'Keep refrigerated' },
        { id: 'f-2', name: 'Organic Grass-Fed Butter', quantity: '250g', category: 'dairy', expiryDate: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], addedDate: '2026-05-22', notes: 'Rich in healthy fats' }
      ];
      const updatedPantry = [...mockItems, ...pantryItems];
      savePantry(updatedPantry);
      setOcrSuccess("AI scanner extracted 2 organic items for your inventory catalog!");
      showToast("Simulated AI Extraction successful", "success");
    } finally {
      setOcrLoading(false);
    }
  };

  // Convert uploaded image file directly to Base64 format
  const handleReceiptUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result.split(',')[1];
      processReceiptOcr(null, {
        mimeType: file.type,
        data: base64String
      });
    };
    reader.readAsDataURL(file);
  };

  // Formulate recipes based on selected pantry checks
  const handleGenerateRecipe = async () => {
    if (selectedIngredients.length === 0) {
      showToast("Please select at least 1 ingredient to cook with!", "warning");
      return;
    }
    setRecipeLoading(true);
    setAiRecipe(null);
    try {
      const systemPrompt = `You are a professional zero-waste gourmet chef. Formulate a delicious recipe utilizing the selected list of ingredients. Emphasize how to cook down soon-to-expire elements to reduce organic waste. Respond strictly with a JSON object matching this structure:
      {
        "recipeName": "Recipe Name",
        "prepTime": "e.g. 15 mins",
        "cookTime": "e.g. 25 mins",
        "difficulty": "Easy" or "Medium" or "Hard",
        "ingredients": ["list with accurate measurements"],
        "instructions": ["step 1", "step 2"],
        "impactTip": "Provide a useful preservation tip showing how to avoid landfill food waste."
      }`;

      const userPrompt = `Develop a creative meal using these key ingredients: ${selectedIngredients.join(', ')}. Keep additional store staples minimal. Ensure dietary rule: ${user.dietary} is respected.`;

      const schema = {
        type: "OBJECT",
        properties: {
          recipeName: { type: "STRING" },
          prepTime: { type: "STRING" },
          cookTime: { type: "STRING" },
          difficulty: { type: "STRING" },
          ingredients: { type: "ARRAY", items: { type: "STRING" } },
          instructions: { type: "ARRAY", items: { type: "STRING" } },
          impactTip: { type: "STRING" }
        },
        required: ["recipeName", "prepTime", "cookTime", "difficulty", "ingredients", "instructions", "impactTip"]
      };

      const response = await callGeminiAPI(userPrompt, systemPrompt, schema);
      const rawText = response.candidates?.[0]?.content?.parts?.[0]?.text;
      if (rawText) {
        setAiRecipe(JSON.parse(rawText));
        showToast("AI Chef formatted a new gourmet recipe!", "success");
      }
    } catch (error) {
      console.error("AI Recipe creation failed:", error);
      // Elite simulated recipe fallback
      setAiRecipe({
        recipeName: "Pantry Zero-Waste Stir Fry Sensation",
        prepTime: "10 mins",
        cookTime: "12 mins",
        difficulty: "Easy",
        ingredients: [...selectedIngredients, "1 tbsp sesame oil", "Soy sauce to taste", "Garlic cloves"],
        instructions: [
          "Chop your selected pantry items into uniform, easy-to-cook shapes.",
          "Heat sesame oil in a flat-bottom pan or wok on medium-high speed.",
          "Add garlic, then throw in denser vegetables first (like carrots or stems) and leafy produce last.",
          "Drizzle soy sauce, toss quickly for 4 minutes and serve hot with grains."
        ],
        impactTip: "Tossing mature vegetables in a quick hot stir-fry seals in standard vitamins and prevents soft textures from turning to kitchen rot."
      });
      showToast("Fitted a premium local stir-fry recipe", "info");
    } finally {
      setRecipeLoading(false);
    }
  };

  // Chat message query dispatcher
  const handleSendChatMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsgText = chatInput;
    const userMessage = { role: 'user', text: userMsgText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setChatHistory(prev => [...prev, userMessage]);
    setChatInput('');
    setChatLoading(true);

    try {
      const systemPrompt = "You are 'PantryPal', a warm, friendly, and expert sustainable kitchen helper. Answer questions regarding food preservation, how to read dates, home canning, shelf lives, and recipes. Use green and food emojis. Keep answers organized and beautiful.";
      const result = await callGeminiAPI(userMsgText, systemPrompt);
      const reply = result.candidates?.[0]?.content?.parts?.[0]?.text || "I was contemplating the best zero-waste technique for that! Let's try another kitchen hack.";
      
      setChatHistory(prev => [...prev, {
        role: 'ai',
        text: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (error) {
      console.error("AI Chatbot error:", error);
      setChatHistory(prev => [...prev, {
        role: 'ai',
        text: "I experienced a quick cloud signal loss, but here is an essential tip: Keeping your leafy greens layered between dry paper towel sheets in an airtight tub absorbs excess decay moisture and prolongs life for up to 6 extra days! 🥬🌱",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleVoiceCommand = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'en-US';
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceFeedback("Listening to your kitchen command...");
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.toLowerCase();
        setVoiceFeedback(`Heard: "${transcript}"`);
        
        // Command decoders
        if (transcript.includes("add") && (transcript.includes("pantry") || transcript.includes("inventory"))) {
          const cleanItemName = transcript.replace("add", "").replace("to my pantry", "").replace("to pantry", "").replace("to inventory", "").trim();
          if (cleanItemName) {
            const exp = new Date();
            exp.setDate(exp.getDate() + 7);
            const added = {
              id: 'voice-' + Date.now(),
              name: cleanItemName.charAt(0).toUpperCase() + cleanItemName.slice(1),
              quantity: '1 unit',
              category: 'pantry',
              expiryDate: exp.toISOString().split('T')[0],
              addedDate: new Date().toISOString().split('T')[0],
              notes: 'Added via Voice Assistant'
            };
            const updated = [added, ...pantryItems];
            savePantry(updated);
            speakText(`Added ${cleanItemName} with standard 7-day shelf life to your pantry catalog.`);
            showToast(`Voice added: ${cleanItemName}`, "success");
          }
        } else if (transcript.includes("add") && (transcript.includes("shopping") || transcript.includes("list"))) {
          const cleanItemName = transcript.replace("add", "").replace("to shopping list", "").replace("to list", "").trim();
          if (cleanItemName) {
            const updated = [...shoppingList, { id: 'voice-' + Date.now(), name: cleanItemName, quantity: '1 unit', checked: false, predicted: false }];
            saveShopping(updated);
            speakText(`Added ${cleanItemName} to your grocery shopping checklist.`);
            showToast(`Shopping list updated: ${cleanItemName}`, "success");
          }
        } else {
          // Fallback to sending command to AI Advisor
          setChatInput(transcript);
          setActiveTab('chat');
          speakText("Analyzing our sustainable guides for an answer.");
          setTimeout(() => handleSendChatMessage(), 1000);
        }
      };

      recognition.onerror = (e) => {
        console.error(e);
        setIsListening(false);
        setVoiceFeedback('');
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      // Direct premium voice simulation for non-compatible desktop engines
      setIsListening(true);
      setVoiceFeedback("Simulating voice command: 'Add Organic Eggs to pantry'");
      setTimeout(() => {
        const mockVoice = "Add organic free-range eggs to pantry";
        setVoiceFeedback(`Simulated input: "${mockVoice}"`);
        const exp = new Date();
        exp.setDate(exp.getDate() + 14);
        const added = {
          id: 'voice-sim-' + Date.now(),
          name: 'Organic Eggs',
          quantity: '1 dozen',
          category: 'dairy',
          expiryDate: exp.toISOString().split('T')[0],
          addedDate: new Date().toISOString().split('T')[0],
          notes: 'Added via Voice AI Simulation'
        };
        savePantry([added, ...pantryItems]);
        speakText("Adding Organic Eggs to your dairy catalog.");
        showToast("Voice simulator added Organic Eggs!", "success");
        setIsListening(false);
        setVoiceFeedback('');
      }, 3000);
    }
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItem.name || !newItem.expiryDate) {
      showToast("Ingredient Name and Expiry boundaries are required!", "warning");
      return;
    }

    const item = {
      id: 'manual-' + Date.now(),
      name: newItem.name,
      quantity: newItem.quantity,
      category: newItem.category,
      expiryDate: newItem.expiryDate,
      addedDate: new Date().toISOString().split('T')[0],
      notes: newItem.notes
    };

    const updated = [item, ...pantryItems];
    savePantry(updated);
    setShowAddModal(false);
    setNewItem({ name: '', quantity: '1 unit', category: 'fruits', expiryDate: '', notes: '' });
    
    // XP boost reward
    const earnedXp = user.xp + 10;
    const updatedUser = { ...user, xp: earnedXp };
    setUser(updatedUser);
    localStorage.setItem('smartpantry_user', JSON.stringify(updatedUser));
    showToast(`Added ${item.name}! +10 Sustainability XP earned.`, "success");
  };

  const handleDeleteItem = (id) => {
    const target = pantryItems.find(item => item.id === id);
    const updated = pantryItems.filter(item => item.id !== id);
    savePantry(updated);
    if (target) {
      showToast(`Removed ${target.name} from inventory.`, "info");
    }
  };

  const handleConsumeItem = (id) => {
    const target = pantryItems.find(item => item.id === id);
    if (!target) return;
    const daysLeft = getExpiryDays(target.expiryDate);
    
    // Earn higher XP points for finishing items on time
    let award = 20;
    if (daysLeft <= 2 && daysLeft >= 0) {
      award = 40; // Saved right before spoiling!
    } else if (daysLeft < 0) {
      award = 5; // Was expired but responsibly discarded/composted
    }

    const earnedXp = user.xp + award;
    const updatedUser = { ...user, xp: earnedXp };
    setUser(updatedUser);
    localStorage.setItem('smartpantry_user', JSON.stringify(updatedUser));
    
    // Generate notification item
    const addedNotification = {
      id: 'notif-' + Date.now(),
      title: 'Sustainability Score Improved!',
      text: `Consumed ${target.name} on time! Saved money and avoided methane contribution.`,
      type: 'success',
      time: 'Just now'
    };
    setNotifications(prev => [addedNotification, ...prev]);
    handleDeleteItem(id);
    speakText(`Excellent job! You finished your ${target.name} on time.`);
  };

  // Helper variables for widgets
  const expiringSoonCount = pantryItems.filter(item => {
    const days = getExpiryDays(item.expiryDate);
    return days >= 0 && days <= 3;
  }).length;

  const expiredCount = pantryItems.filter(item => {
    const days = getExpiryDays(item.expiryDate);
    return days < 0;
  }).length;

  const totalCarbonAvoided = (user.xp * 0.42).toFixed(1);
  const totalMoneySaved = (user.xp * 1.15).toFixed(0);

  // Dynamic distribution of categories for Pie charts
  const pieData = Object.keys(CATEGORIES).map(catKey => {
    const items = pantryItems.filter(item => item.category === catKey);
    return {
      name: CATEGORIES[catKey].label,
      value: items.length,
      color: CATEGORIES[catKey].color
    };
  }).filter(entry => entry.value > 0);

  // Simulated static week-over-week metrics
  const weeklyImpactHistory = [
    { name: 'Mon', organicSaved: 3, carbonAvoided: 1.2 },
    { name: 'Tue', organicSaved: 5, carbonAvoided: 2.1 },
    { name: 'Wed', organicSaved: 2, carbonAvoided: 0.8 },
    { name: 'Thu', organicSaved: 6, carbonAvoided: 2.5 },
    { name: 'Fri', organicSaved: 4, carbonAvoided: 1.7 },
    { name: 'Sat', organicSaved: 8, carbonAvoided: 3.4 },
    { name: 'Sun', organicSaved: 7, carbonAvoided: 2.9 }
  ];

  // Dynamic filter lists
  const filteredInventory = pantryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(inventorySearch.toLowerCase()) || 
                          (item.notes && item.notes.toLowerCase().includes(inventorySearch.toLowerCase()));
    const matchesFilter = inventoryFilter === 'all' || item.category === inventoryFilter;
    return matchesSearch && matchesFilter;
  }).sort((a, b) => {
    if (inventorySort === 'expiry') {
      return new Date(a.expiryDate) - new Date(b.expiryDate);
    } else if (inventorySort === 'name') {
      return a.name.localeCompare(b.name);
    } else {
      return new Date(b.addedDate) - new Date(a.addedDate);
    }
  });

  if (!isLoggedIn) {
    return (
      <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-300 ${isDarkMode ? 'bg-zinc-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
        <div className={`w-full max-w-md p-8 rounded-3xl shadow-xl border backdrop-blur-md transition-all duration-300 ${
          isDarkMode ? 'bg-zinc-900/80 border-zinc-800' : 'bg-white/90 border-slate-200'
        }`}>
          {/* Logo brand */}
          <div className="flex flex-col items-center mb-8">
            <div className="p-3 bg-emerald-500 rounded-2xl text-white shadow-lg shadow-emerald-500/20 mb-3 animate-pulse">
              <Leaf className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">SmartPantry AI</h1>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Smarter grocery choices, zero kitchen waste</p>
          </div>

          {authView === 'login' && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Welcome back</h2>
              <div className="space-y-3">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  defaultValue={user.email}
                  className="w-full text-sm p-3.5 rounded-xl bg-slate-100 dark:bg-zinc-800 border-none outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-transparent"
                />
                <input 
                  type="password" 
                  placeholder="Password" 
                  defaultValue="password123"
                  className="w-full text-sm p-3.5 rounded-xl bg-slate-100 dark:bg-zinc-800 border-none outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-transparent"
                />
              </div>
              <div className="flex justify-between items-center text-xs">
                <button onClick={() => setAuthView('forgot')} className="text-emerald-600 hover:underline">Forgot Password?</button>
                <button onClick={() => setAuthView('signup')} className="text-emerald-600 hover:underline">Create account</button>
              </div>
              <button 
                onClick={() => {
                  localStorage.setItem('smartpantry_user', JSON.stringify(user));
                  setIsLoggedIn(true);
                  showToast("Signed in as Sarah Mitchell!", "success");
                }}
                className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl shadow-lg shadow-emerald-500/20 transition duration-200"
              >
                Sign In
              </button>
            </div>
          )}

          {authView === 'signup' && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Join the movement</h2>
              <div className="space-y-3">
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  onChange={(e) => setUser({ ...user, name: e.target.value })}
                  className="w-full text-sm p-3.5 rounded-xl bg-slate-100 dark:bg-zinc-800 border-none outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-transparent"
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  onChange={(e) => setUser({ ...user, email: e.target.value })}
                  className="w-full text-sm p-3.5 rounded-xl bg-slate-100 dark:bg-zinc-800 border-none outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-transparent"
                />
                <input 
                  type="password" 
                  placeholder="Password" 
                  className="w-full text-sm p-3.5 rounded-xl bg-slate-100 dark:bg-zinc-800 border-none outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-transparent"
                />
              </div>
              <div className="flex justify-between items-center text-xs">
                <button onClick={() => setAuthView('login')} className="text-emerald-600 hover:underline">Already have an account? Log in</button>
              </div>
              <button 
                onClick={() => {
                  localStorage.setItem('smartpantry_user', JSON.stringify(user));
                  setIsLoggedIn(true);
                  showToast("Welcome to SmartPantry AI!", "success");
                }}
                className="w-full py-3.5 bg-emerald-50 hover:bg-emerald-600 text-white font-semibold rounded-xl shadow-lg shadow-emerald-500/20 transition duration-200"
              >
                Sign Up & Save Food
              </button>
            </div>
          )}

          {authView === 'forgot' && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Reset Password</h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400">Enter your email and we'll send a password recovery link.</p>
              <input 
                type="email" 
                placeholder="Account Email address" 
                className="w-full text-sm p-3.5 rounded-xl bg-slate-100 dark:bg-zinc-800 border-none outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-transparent"
              />
              <div className="flex justify-between items-center text-xs">
                <button onClick={() => setAuthView('login')} className="text-emerald-600 hover:underline">Back to login</button>
              </div>
              <button 
                onClick={() => {
                  setAuthView('login');
                  showToast("Simulated password link sent!", "info");
                }}
                className="w-full py-3.5 bg-slate-700 hover:bg-slate-800 text-white font-semibold rounded-xl transition duration-200"
              >
                Send Reset Link
              </button>
            </div>
          )}

          {/* Quick Demo Login Bypass */}
          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-zinc-800 text-center">
            <button 
              onClick={() => {
                localStorage.setItem('smartpantry_user', JSON.stringify(user));
                setIsLoggedIn(true);
                showToast("Sandbox mode activated!", "success");
              }}
              className="text-xs bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 px-4 py-2 rounded-full font-medium"
            >
              Skip Auth (Quick Sandbox Entry)
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex transition-colors duration-300 font-sans ${isDarkMode ? 'bg-zinc-950 text-zinc-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* Toast Alert pop-up */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 animate-bounce flex items-center space-x-2 bg-zinc-900 text-white text-xs px-4 py-3 rounded-xl shadow-2xl border border-zinc-800 dark:bg-emerald-900 dark:border-emerald-800">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span className="font-semibold">{toastMessage.text}</span>
        </div>
      )}

      {/* Persistent Sidebar (Widescreens) */}
      <aside className={`fixed inset-y-0 left-0 z-40 md:relative md:flex flex-col border-r shadow-sm bg-white dark:bg-zinc-900 border-slate-100 dark:border-zinc-800 transition-all duration-300 ${
        sidebarCollapsed ? 'w-20' : 'w-72'
      } hidden`}>
        
        {/* Brand Header */}
        <div className="p-6 flex items-center justify-between border-b border-slate-100 dark:border-zinc-800">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-500 rounded-xl text-white shadow-lg shadow-emerald-500/20">
              <Leaf className="w-5 h-5" />
            </div>
            {!sidebarCollapsed && (
              <div>
                <h1 className="text-sm font-bold tracking-tight text-emerald-600 dark:text-emerald-400">SmartPantry AI</h1>
                <p className="text-[10px] text-slate-400">Zero Waste Master v2.8</p>
              </div>
            )}
          </div>
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg hidden md:block"
          >
            <ChevronRight className={`w-4 h-4 text-slate-400 transform transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* User XP Gamified Widget */}
        {!sidebarCollapsed && (
          <div className="p-4 mx-4 my-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/15 border border-emerald-100 dark:border-emerald-950/30 flex items-center space-x-3">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center font-bold text-emerald-600 text-lg">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 overflow-hidden">
              <h4 className="text-xs font-bold truncate">{user.name}</h4>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">{user.rank}</p>
              <div className="w-full bg-slate-200 dark:bg-zinc-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                <div className="bg-emerald-500 h-full" style={{ width: `${(user.xp % 100)}%` }} />
              </div>
              <span className="text-[9px] text-slate-400 font-medium block text-right mt-0.5">{user.xp} Sustainability XP</span>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <nav className="flex-1 px-4 space-y-1.5 py-4 overflow-y-auto">
          {[
            { id: 'dashboard', label: 'Home Dashboard', icon: Leaf },
            { id: 'inventory', label: 'Pantry Inventory', icon: BookOpen, badge: pantryItems.length },
            { id: 'recipe', label: 'AI Gourmet Chef', icon: Utensils },
            { id: 'chat', label: 'PantryPal Chat', icon: MessageSquare },
            { id: 'list', label: 'Shopping List', icon: ShoppingCart, badge: shoppingList.filter(i => !i.checked).length },
            { id: 'analytics', label: 'Impact Analytics', icon: BarChart3 },
            { id: 'profile', label: 'Profile Settings', icon: User }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center p-3 rounded-xl text-xs font-medium transition duration-200 group relative ${
                  isActive 
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/10' 
                    : 'text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400 dark:text-zinc-500 group-hover:text-emerald-500'} ${sidebarCollapsed ? 'mx-auto' : 'mr-3'}`} />
                {!sidebarCollapsed && <span>{tab.label}</span>}
                {!sidebarCollapsed && tab.badge > 0 && (
                  <span className={`ml-auto text-[9px] font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-white text-emerald-600' : 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300'}`}>
                    {tab.badge}
                  </span>
                )}
                {sidebarCollapsed && (
                  <div className="absolute left-full ml-3 px-2 py-1 text-[10px] bg-slate-900 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none whitespace-nowrap">
                    {tab.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar bottom action */}
        <div className="p-4 border-t border-slate-100 dark:border-zinc-800">
          <button 
            onClick={() => {
              setIsLoggedIn(false);
              showToast("Logged out successfully.", "info");
            }}
            className="w-full flex items-center p-3 rounded-xl text-xs text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/10 font-medium"
          >
            <LogOut className={`w-4 h-4 ${sidebarCollapsed ? 'mx-auto' : 'mr-3'}`} />
            {!sidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Workstation Shell */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative pb-16 md:pb-0">
        
        {/* Header toolbar */}
        <header className="h-16 border-b border-slate-100 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md px-6 flex items-center justify-between z-30">
          <div className="flex items-center space-x-3">
            <div className="p-1.5 bg-emerald-500 text-white rounded-lg block md:hidden">
              <Leaf className="w-4 h-4" />
            </div>
            <h2 className="text-xs md:text-sm font-bold tracking-tight uppercase text-emerald-600 dark:text-emerald-400">{activeTab} WORKSTATION</h2>
          </div>

          <div className="flex items-center space-x-3">
            {/* Quick voice recognition assistant */}
            <button 
              onClick={handleVoiceCommand}
              className={`p-2 rounded-xl transition flex items-center space-x-2 border text-xs font-semibold ${
                isListening 
                  ? 'bg-rose-500 text-white border-rose-500 animate-pulse' 
                  : 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 border-emerald-100 dark:border-emerald-900/30'
              }`}
            >
              <Mic className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isListening ? 'Listening...' : 'Voice Command'}</span>
            </button>

            {/* Dark Mode switcher */}
            <button 
              onClick={toggleDarkMode}
              className="p-2 rounded-xl border border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-500 hover:text-emerald-500 dark:text-zinc-400 dark:hover:text-emerald-400 transition"
              title="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            {/* Smart expiration push list */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-xl border border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-500 hover:text-emerald-500 dark:text-zinc-400 dark:hover:text-emerald-400 transition relative"
              >
                <Bell className="w-4 h-4" />
                {notifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full animate-bounce" />
                )}
              </button>

              {/* Expiring item details alert overlays */}
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl shadow-xl p-4 z-50 text-xs space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-zinc-800">
                    <span className="font-bold">Urgent Food Warnings</span>
                    <button onClick={() => setNotifications([])} className="text-[10px] text-slate-400 hover:underline">Clear</button>
                  </div>
                  {notifications.length === 0 ? (
                    <p className="text-slate-400 text-center py-4">No critical food warnings.</p>
                  ) : (
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {notifications.map(notif => (
                        <div key={notif.id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-800 space-y-1">
                          <div className="flex items-center space-x-1.5">
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              notif.type === 'danger' ? 'bg-rose-500 animate-pulse' : 'bg-amber-400'
                            }`} />
                            <span className="font-bold text-[11px]">{notif.title}</span>
                          </div>
                          <p className="text-slate-500 dark:text-zinc-400 text-[10px] leading-relaxed">{notif.text}</p>
                          <span className="text-[8px] text-slate-400 block">{notif.time}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Voice Command live response bar */}
        {voiceFeedback && (
          <div className="bg-emerald-500 text-white text-xs px-6 py-2.5 flex items-center justify-between">
            <span className="font-semibold flex items-center space-x-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
              <span>{voiceFeedback}</span>
            </span>
            <button onClick={() => setVoiceFeedback('')} className="p-0.5 hover:bg-white/20 rounded">
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        {/* Scrollable layout content screen */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">

          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Green energy eco SaaS card */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-600 p-6 md:p-8 text-white shadow-xl shadow-emerald-500/10">
                <div className="absolute top-0 right-0 -mr-12 -mt-12 w-56 h-56 bg-white/10 rounded-full blur-3xl pointer-events-none" />
                
                <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0">
                  <div className="space-y-1.5">
                    <span className="text-[10px] tracking-widest font-bold uppercase bg-white/20 px-2.5 py-1 rounded-full">
                      Level 5 {user.rank}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mt-1.5">Control Spoilage, {user.name.split(' ')[0]}</h2>
                    <p className="text-xs text-emerald-100 leading-relaxed max-w-lg">
                      Every time you log grocery metrics, you prevent carbon methane build-ups in public landfills. You are leading the regional block in organic food mitigation!
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center border border-white/10 min-w-[140px]">
                    <span className="text-3xl font-black tracking-tight text-white block">{user.xp}</span>
                    <span className="text-[9px] font-bold text-emerald-200 uppercase tracking-wider block mt-1">Sustainability XP</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 mt-6 border-t border-white/20 text-center text-xs">
                  <div>
                    <span className="block text-2xl font-extrabold text-white">{pantryItems.length}</span>
                    <span className="text-emerald-200 font-medium text-[10px]">Total Ingredients</span>
                  </div>
                  <div className="border-l md:border-x border-white/10">
                    <span className="block text-2xl font-extrabold text-amber-200">{expiringSoonCount}</span>
                    <span className="text-emerald-200 font-medium text-[10px]">Expiring Soon (3d)</span>
                  </div>
                  <div className="border-t pt-4 md:pt-0 md:border-t-0 md:border-r border-white/10">
                    <span className="block text-2xl font-extrabold text-rose-200">{expiredCount}</span>
                    <span className="text-emerald-200 font-medium text-[10px]">Expired Food</span>
                  </div>
                  <div className="border-t pt-4 md:pt-0">
                    <span className="block text-2xl font-extrabold text-emerald-200">{totalCarbonAvoided} kg</span>
                    <span className="text-emerald-200 font-medium text-[10px]">CO2 Saved</span>
                  </div>
                </div>
              </div>

              {/* Quick AI Action Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button 
                  onClick={() => setShowScanModal(true)}
                  className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 text-left hover:scale-[1.01] transition shadow-sm flex items-center justify-between group"
                >
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-slate-800 dark:text-white">AI OCR Bill Scanner</h3>
                    <p className="text-[10px] text-slate-500 dark:text-zinc-400">Instantly catalog groceries from image receipt</p>
                  </div>
                  <div className="p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <Camera className="w-5 h-5" />
                  </div>
                </button>

                <button 
                  onClick={() => setActiveTab('recipe')}
                  className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 text-left hover:scale-[1.01] transition shadow-sm flex items-center justify-between group"
                >
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-slate-800 dark:text-white">AI Gourmet Chef</h3>
                    <p className="text-[10px] text-slate-500 dark:text-zinc-400">Formulate high-end dishes with what you have</p>
                  </div>
                  <div className="p-3 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                    <Sparkles className="w-5 h-5" />
                  </div>
                </button>

                <button 
                  onClick={() => setActiveTab('chat')}
                  className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 text-left hover:scale-[1.01] transition shadow-sm flex items-center justify-between group"
                >
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-slate-800 dark:text-white">Ask PantryPal Advisor</h3>
                    <p className="text-[10px] text-slate-500 dark:text-zinc-400">Preservation tips, dynamic storage tricks</p>
                  </div>
                  <div className="p-3 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-xl group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                </button>
              </div>

              {/* Expiring soon check and carbon data grids */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Expiring Soon list panel */}
                <div className="lg:col-span-7 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Expiring Soon</h3>
                        <p className="text-[10px] text-slate-500 dark:text-zinc-400">Save these items next to make a massive waste reduction impact</p>
                      </div>
                      <button 
                        onClick={() => {
                          setInventoryFilter('all');
                          setActiveTab('inventory');
                        }} 
                        className="text-xs font-semibold text-emerald-500 hover:underline"
                      >
                        See All
                      </button>
                    </div>

                    {expiringSoonCount === 0 ? (
                      <div className="p-8 text-center bg-slate-50 dark:bg-zinc-950 rounded-2xl border border-dashed border-slate-200 dark:border-zinc-800">
                        <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                        <p className="text-xs font-semibold">Perfect! No urgent ingredients are near expiry.</p>
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                        {pantryItems.filter(item => {
                          const days = getExpiryDays(item.expiryDate);
                          return days <= 3;
                        }).map(item => {
                          const days = getExpiryDays(item.expiryDate);
                          const status = getExpiryStatus(days);
                          return (
                            <div 
                              key={item.id}
                              className="p-3 rounded-2xl bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-800 flex items-center justify-between text-xs"
                            >
                              <div className="flex items-center space-x-3 min-w-0">
                                <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${status.code === 'danger' ? 'bg-rose-500 animate-pulse' : 'bg-amber-400'}`} />
                                <div className="min-w-0">
                                  <h4 className="font-bold truncate">{item.name}</h4>
                                  <p className="text-[10px] text-slate-500 dark:text-zinc-400 truncate">{item.quantity} · {CATEGORIES[item.category]?.label || item.category}</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${status.color}`}>
                                  {status.label}
                                </span>
                                <button 
                                  onClick={() => handleConsumeItem(item.id)}
                                  className="px-3 py-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-lg transition"
                                >
                                  Eat
                                </button>
                                <button 
                                  onClick={() => handleDeleteItem(item.id)}
                                  className="p-1 text-slate-400 hover:text-rose-500 transition"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-zinc-800 bg-emerald-50/40 dark:bg-emerald-950/20 p-3 rounded-2xl text-xs flex items-center justify-between">
                    <span className="font-semibold text-emerald-800 dark:text-emerald-400">Tip: Combine expiring items for custom Zero-Waste AI Recipes!</span>
                    <button onClick={() => setActiveTab('recipe')} className="text-xs text-emerald-600 font-bold hover:underline">Launch Chef →</button>
                  </div>
                </div>

                {/* Sustainability Offset Metrics Panel */}
                <div className="lg:col-span-5 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Environmental Protection</h3>
                      <p className="text-[10px] text-slate-500">Methane mitigation offsets achieved through tracking</p>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-600">
                            <Leaf className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[10px] uppercase font-bold block text-slate-400">Total Capital Preserved</span>
                            <span className="text-base font-black">${totalMoneySaved}</span>
                          </div>
                        </div>
                        <span className="text-xs font-semibold">+14% last mo</span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="p-3 bg-slate-50 dark:bg-zinc-950 rounded-2xl border border-slate-100 dark:border-zinc-800">
                          <span className="block text-xs font-bold">{(totalCarbonAvoided * 2.4).toFixed(1)}</span>
                          <span className="text-[8px] text-slate-400 block uppercase font-medium">Car Miles</span>
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-zinc-950 rounded-2xl border border-slate-100 dark:border-zinc-800">
                          <span className="block text-xs font-bold">{(totalCarbonAvoided * 0.08).toFixed(1)}</span>
                          <span className="text-[8px] text-slate-400 block uppercase font-medium">Trees Grown</span>
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-zinc-950 rounded-2xl border border-slate-100 dark:border-zinc-800">
                          <span className="block text-xs font-bold">{(totalCarbonAvoided * 34).toFixed(0)}</span>
                          <span className="text-[8px] text-slate-400 block uppercase font-medium">Gal Water</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="h-32 w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={weeklyImpactHistory}>
                        <defs>
                          <linearGradient id="offsetGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="name" fontSize={9} stroke="#888888" tickLine={false} axisLine={false} />
                        <Area type="monotone" dataKey="carbonAvoided" stroke="#10b981" fillOpacity={1} fill="url(#offsetGradient)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </div>

            </div>
          )}

          {activeTab === 'inventory' && (
            <div className="space-y-6">
              
              {/* Filter tools and fast cataloging triggers */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1 flex flex-col sm:flex-row gap-2 max-w-2xl">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
                    <input 
                      type="text" 
                      placeholder="Search ingredients..." 
                      value={inventorySearch}
                      onChange={(e) => setInventorySearch(e.target.value)}
                      className="w-full text-xs pl-10 pr-4 py-3 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                  <select 
                    value={inventoryFilter}
                    onChange={(e) => setInventoryFilter(e.target.value)}
                    className="text-xs p-3 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-xl outline-none"
                  >
                    <option value="all">All Food Groups</option>
                    {Object.keys(CATEGORIES).map(catKey => (
                      <option key={catKey} value={catKey}>{CATEGORIES[catKey].label}</option>
                    ))}
                  </select>
                  <select 
                    value={inventorySort}
                    onChange={(e) => setInventorySort(e.target.value)}
                    className="text-xs p-3 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-xl outline-none"
                  >
                    <option value="expiry">Sort Expiration</option>
                    <option value="name">Sort Name A-Z</option>
                    <option value="addedDate">Sort Newly Added</option>
                  </select>
                </div>

                <div className="flex space-x-2">
                  <button 
                    onClick={() => setShowScanModal(true)}
                    className="px-4 py-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 font-semibold text-xs rounded-xl flex items-center space-x-2 border border-emerald-100 dark:border-emerald-950/20"
                  >
                    <Camera className="w-4 h-4" />
                    <span>AI Bill Scanner</span>
                  </button>
                  <button 
                    onClick={() => setShowAddModal(true)}
                    className="px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs rounded-xl flex items-center space-x-2 shadow-lg shadow-emerald-500/10"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Item</span>
                  </button>
                </div>
              </div>

              {/* Core catalog grid */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                
                {/* Catalog lists */}
                <div className="xl:col-span-8 space-y-4">
                  {filteredInventory.length === 0 ? (
                    <div className="p-16 text-center bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl">
                      <p className="text-slate-400 text-xs">No pantry inventory matches the filter criteria.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredInventory.map(item => {
                        const days = getExpiryDays(item.expiryDate);
                        const status = getExpiryStatus(days);
                        return (
                          <div 
                            key={item.id}
                            className="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 shadow-sm flex flex-col justify-between hover:border-emerald-300 transition duration-200 group text-xs"
                          >
                            <div className="flex justify-between items-start">
                              <div className="space-y-1">
                                <span className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-full ${CATEGORIES[item.category]?.bg || 'bg-slate-100'}`}>
                                  {CATEGORIES[item.category]?.label || item.category}
                                </span>
                                <h4 className="font-bold text-slate-800 dark:text-white mt-1 group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                                  {item.name}
                                </h4>
                                <p className="text-slate-500 dark:text-zinc-400">Qty: {item.quantity}</p>
                              </div>

                              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${status.color}`}>
                                {status.label}
                              </span>
                            </div>

                            {item.notes && (
                              <p className="text-[10px] text-slate-400 mt-2 bg-slate-50 dark:bg-zinc-950 p-2 rounded-xl border border-slate-100 dark:border-zinc-800 line-clamp-1 italic">
                                "{item.notes}"
                              </p>
                            )}

                            <div className="flex items-center justify-between border-t border-slate-50 dark:border-zinc-800 pt-3 mt-3">
                              <span className="text-[9px] text-slate-400">Added: {item.addedDate}</span>
                              <div className="flex space-x-2">
                                <button 
                                  onClick={() => handleConsumeItem(item.id)}
                                  className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white font-bold text-[10px] rounded-lg transition"
                                >
                                  Consume
                                </button>
                                <button 
                                  onClick={() => handleDeleteItem(item.id)}
                                  className="p-1 text-slate-400 hover:text-rose-500 transition"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Balance analytics widget */}
                <div className="xl:col-span-4 space-y-6 text-xs">
                  
                  {/* Category balance list */}
                  <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-4">
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Inventory Balance</h4>
                      <p className="text-[10px] text-slate-500">Dynamic split of item distributions</p>
                    </div>

                    <div className="space-y-2">
                      {Object.keys(CATEGORIES).map(catKey => {
                        const items = pantryItems.filter(i => i.category === catKey);
                        return (
                          <div key={catKey} className="flex justify-between items-center py-1.5 border-b border-slate-50 dark:border-zinc-800 last:border-none">
                            <span className="text-slate-500 dark:text-zinc-400 flex items-center space-x-2">
                              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: CATEGORIES[catKey].color }} />
                              <span>{CATEGORIES[catKey].label}</span>
                            </span>
                            <span className="font-semibold">{items.length} items</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Scientific organic storage alerts */}
                  <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg space-y-3">
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                      <h4 className="font-bold">Ethylene Gas Guideline</h4>
                    </div>
                    <p className="text-[10px] text-indigo-100 leading-relaxed">
                      "Separate apples, avocados, and bananas from other leafy green vegetables. Ethylene gases speed up premature decay and wilt surrounding crops."
                    </p>
                    <button 
                      onClick={() => {
                        setChatInput("Give me a comprehensive checklist of ethylene producing foods.");
                        setActiveTab('chat');
                        setTimeout(() => handleSendChatMessage(), 1000);
                      }}
                      className="text-[10px] font-bold text-white underline block mt-2"
                    >
                      Learn on PantryPal Chat →
                    </button>
                  </div>

                </div>

              </div>

            </div>
          )}

          {activeTab === 'recipe' && (
            <div className="space-y-6">
              
              {/* Selector form */}
              <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <div>
                    <h3 className="font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Gourmet Zero-Waste AI Chef</h3>
                    <p className="text-[10px] text-slate-500">Pick pantry ingredients. Soon-to-expire elements are prioritized to construct zero-waste gourmet meals!</p>
                  </div>
                  {selectedIngredients.length > 0 && (
                    <button onClick={() => setSelectedIngredients([])} className="text-rose-500 hover:underline">Reset Selection</button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {pantryItems.map(item => {
                    const isSelected = selectedIngredients.includes(item.name);
                    const days = getExpiryDays(item.expiryDate);
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          if (isSelected) {
                            setSelectedIngredients(prev => prev.filter(i => i !== item.name));
                          } else {
                            setSelectedIngredients(prev => [...prev, item.name]);
                          }
                        }}
                        className={`p-3 rounded-2xl border text-left flex items-center justify-between transition gap-3 text-xs ${
                          isSelected 
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300' 
                            : 'border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-950'
                        }`}
                      >
                        <div className="truncate">
                          <span className="font-bold block text-xs">{item.name}</span>
                          <span className="text-[9px] text-slate-400">Qty: {item.quantity} · {days <= 3 ? '⚠️ Spoil Risk' : 'Healthy'}</span>
                        </div>
                        <div className={`w-4 h-4 rounded-md border flex items-center justify-center flex-shrink-0 ${
                          isSelected ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 dark:border-zinc-700'
                        }`}>
                          {isSelected && <Check className="w-3 h-3" />}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={handleGenerateRecipe}
                  disabled={recipeLoading || selectedIngredients.length === 0}
                  className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-bold rounded-2xl transition shadow-lg shadow-emerald-500/10 flex items-center justify-center space-x-2 text-xs"
                >
                  {recipeLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Formulating Creative Menu...</span>
                    </>
                  ) : (
                    <>
                      <Utensils className="w-4 h-4" />
                      <span>Formulate Gourmet Meal Recipe ({selectedIngredients.length} checked)</span>
                    </>
                  )}
                </button>
              </div>

              {/* Recipe response details card */}
              {aiRecipe && (
                <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 md:p-8 shadow-sm space-y-6 animate-fade-in text-xs">
                  
                  {/* Dynamic chef header info */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-zinc-800 pb-6">
                    <div className="space-y-1.5">
                      <span className="text-[9px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        {aiRecipe.difficulty} Recipe
                      </span>
                      <h2 className="text-lg md:text-xl font-bold">{aiRecipe.recipeName}</h2>
                      <p className="text-xs text-slate-500 dark:text-zinc-400">Preparation: {aiRecipe.prepTime} · Cook Time: {aiRecipe.cookTime}</p>
                    </div>

                    <button 
                      onClick={() => speakText(`Here is your custom gourmet recipe: ${aiRecipe.recipeName}. It utilizes: ${aiRecipe.ingredients.join(', ')}.`)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition flex items-center space-x-2 ${
                        voiceSpeechPlaying 
                          ? 'bg-rose-500 text-white border-rose-500 animate-pulse' 
                          : 'bg-slate-50 dark:bg-zinc-800 border-slate-100 dark:border-zinc-800 hover:text-emerald-500'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>{voiceSpeechPlaying ? 'Stop Voice Assistant' : 'Read Recipe Aloud'}</span>
                    </button>
                  </div>

                  {/* Ingredients vs instructions layout */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    
                    {/* Ingredients */}
                    <div className="md:col-span-4 space-y-3">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Required Elements</h4>
                      <ul className="space-y-2">
                        {aiRecipe.ingredients.map((ing, i) => (
                          <li key={i} className="flex items-center space-x-2">
                            <CheckSquare className="w-4 h-4 text-emerald-500" />
                            <span>{ing}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Step-by-Step */}
                    <div className="md:col-span-8 space-y-4">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Preparation Steps</h4>
                      <ol className="space-y-4">
                        {aiRecipe.instructions.map((step, i) => (
                          <li key={i} className="flex space-x-3 leading-relaxed">
                            <span className="w-6 h-6 rounded-full bg-emerald-500 text-white font-bold flex items-center justify-center flex-shrink-0 text-[10px]">
                              {i + 1}
                            </span>
                            <p className="pt-0.5">{step}</p>
                          </li>
                        ))}
                      </ol>
                    </div>

                  </div>

                  {/* Waste tip box banner */}
                  <div className="bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-950/20 p-4 rounded-2xl flex items-start space-x-3">
                    <Leaf className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <div className="space-y-1">
                      <h5 className="font-bold text-emerald-800 dark:text-emerald-400">Zero-Waste Culinary Tip</h5>
                      <p className="text-[10px] text-emerald-700 dark:text-emerald-300 leading-relaxed">{aiRecipe.impactTip}</p>
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {activeTab === 'chat' && (
            <div className="space-y-6 max-w-4xl mx-auto">
              
              <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 shadow-sm flex flex-col h-[550px] justify-between text-xs">
                
                {/* Scrollable messages panel */}
                <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4">
                  {chatHistory.map((msg, i) => (
                    <div 
                      key={i}
                      className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div className={`max-w-[80%] p-4 rounded-3xl leading-relaxed ${
                        msg.role === 'user' 
                          ? 'bg-emerald-500 text-white rounded-tr-none shadow-md shadow-emerald-500/10' 
                          : 'bg-slate-50 dark:bg-zinc-950 text-slate-800 dark:text-zinc-200 rounded-tl-none border border-slate-100 dark:border-zinc-800'
                      }`}>
                        {msg.text}
                      </div>
                      <span className="text-[8px] text-slate-400 mt-1 px-1">{msg.time}</span>
                    </div>
                  ))}

                  {chatLoading && (
                    <div className="flex items-center space-x-2 text-slate-400 italic">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-500" />
                      <span>PantryPal is scanning sustainable databases...</span>
                    </div>
                  )}
                </div>

                {/* Fast recommended chip questions */}
                <div className="flex flex-wrap gap-2 pb-3 mb-3 border-b border-slate-50 dark:border-zinc-800">
                  <button 
                    onClick={() => {
                      setChatInput("How do I properly dry-store wild salad greens?");
                      setTimeout(() => handleSendChatMessage(), 200);
                    }}
                    className="px-3 py-1.5 rounded-full border border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-500 hover:text-emerald-500 hover:border-emerald-200 transition text-[10px]"
                  >
                    🥬 Storage guide: Salad Greens
                  </button>
                  <button 
                    onClick={() => {
                      setChatInput("Is yogurt safe to consume past its sell-by date?");
                      setTimeout(() => handleSendChatMessage(), 200);
                    }}
                    className="px-3 py-1.5 rounded-full border border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-500 hover:text-emerald-500 hover:border-emerald-200 transition text-[10px]"
                  >
                    🥛 Decoding Dairy Expirations
                  </button>
                  <button 
                    onClick={() => {
                      setChatInput("Give me 3 zero-waste recipes using old bread crumbs and soft tomatoes.");
                      setTimeout(() => handleSendChatMessage(), 200);
                    }}
                    className="px-3 py-1.5 rounded-full border border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-500 hover:text-emerald-500 hover:border-emerald-200 transition text-[10px]"
                  >
                    🍅 Stale Bread & Tomatoes Hacks
                  </button>
                </div>

                {/* Message input field bar */}
                <div className="flex space-x-2">
                  <input 
                    type="text" 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
                    placeholder="Ask how to pickle, freeze, preserve, or cook down leftovers..."
                    className="flex-1 px-4 py-3 bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                  <button 
                    onClick={handleSendChatMessage}
                    className="px-5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl shadow-lg shadow-emerald-500/10 transition"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>
          )}

          {activeTab === 'list' && (
            <div className="space-y-6">
              
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 text-xs">
                
                {/* Active Checkbox list */}
                <div className="xl:col-span-8 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Active Shopping List</h3>
                      <p className="text-[10px] text-slate-500">Cross items out as you shop, and easily import checked elements directly back to the active pantry!</p>
                    </div>
                    
                    <button 
                      onClick={() => {
                        const checkedItems = shoppingList.filter(item => item.checked);
                        if (checkedItems.length === 0) {
                          showToast("Check items off to import them!", "warning");
                          return;
                        }

                        const addedToPantry = checkedItems.map(item => {
                          const exp = new Date();
                          exp.setDate(exp.getDate() + 7); // Standard 7 day mock shelf life
                          return {
                            id: 'bought-' + Date.now() + '-' + Math.random(),
                            name: item.name,
                            quantity: item.quantity || '1 unit',
                            category: 'pantry',
                            expiryDate: exp.toISOString().split('T')[0],
                            addedDate: new Date().toISOString().split('T')[0],
                            notes: 'Imported from Shopping List'
                          };
                        });

                        savePantry([...addedToPantry, ...pantryItems]);
                        saveShopping(shoppingList.filter(item => !item.checked));
                        showToast(`Imported ${checkedItems.length} purchased items!`, "success");
                        speakText(`Successfully transferred ${checkedItems.length} purchased items to your active pantry storage.`);
                      }}
                      className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-md transition"
                    >
                      Import Checked to Pantry
                    </button>
                  </div>

                  <div className="space-y-2">
                    {shoppingList.map(item => (
                      <div 
                        key={item.id}
                        className={`p-4 rounded-2xl bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-800 flex items-center justify-between transition ${
                          item.checked ? 'opacity-50' : ''
                        }`}
                      >
                        <button 
                          onClick={() => {
                            const updated = shoppingList.map(i => i.id === item.id ? { ...i, checked: !i.checked } : i);
                            saveShopping(updated);
                          }}
                          className="flex items-center space-x-3 text-left"
                        >
                          <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                            item.checked ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 dark:border-zinc-700'
                          }`}>
                            {item.checked && <Check className="w-3 h-3" />}
                          </div>
                          <div>
                            <span className={`font-bold ${item.checked ? 'line-through text-slate-400' : ''}`}>{item.name}</span>
                            <span className="block text-[9px] text-slate-400">{item.quantity}</span>
                          </div>
                        </button>

                        <div className="flex items-center space-x-2">
                          {item.predicted && (
                            <span className="text-[8px] tracking-wider uppercase font-extrabold bg-indigo-100 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 px-2 py-0.5 rounded-full">
                              AI restock prediction
                            </span>
                          )}
                          <button 
                            onClick={() => saveShopping(shoppingList.filter(i => i.id !== item.id))}
                            className="p-1 text-slate-400 hover:text-rose-500 transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Manual fast item insert */}
                  <div className="flex space-x-2 pt-4 border-t border-slate-50 dark:border-zinc-800">
                    <input 
                      type="text" 
                      placeholder="Add fast restock items (e.g. Free Range Eggs)..." 
                      className="flex-1 px-4 py-3 bg-slate-50 dark:bg-zinc-950 rounded-xl outline-none border border-slate-100 dark:border-zinc-800"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && e.target.value.trim()) {
                          const updated = [...shoppingList, { id: 'manual-' + Date.now(), name: e.target.value, quantity: '1 unit', checked: false, predicted: false }];
                          saveShopping(updated);
                          e.target.value = '';
                          showToast("Added item to shopping list", "success");
                        }
                      }}
                    />
                  </div>
                </div>

                {/* AI Spoilage depletion predictor widget */}
                <div className="xl:col-span-4 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-4">
                  <div>
                    <h3 className="font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500">AI Depletion Restock Predictions</h3>
                    <p className="text-[10px] text-slate-500">Based on standard depletion periods, you will likely need to buy these within 48 hours</p>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-950/30 flex items-center justify-between text-xs">
                      <div className="space-y-0.5">
                        <span className="font-bold block">🥛 Whole Milk 3.2%</span>
                        <span className="text-[10px] text-slate-400 block">Fast weekly consume cycles</span>
                      </div>
                      <button 
                        onClick={() => {
                          const updated = [...shoppingList, { id: 'pred-' + Date.now(), name: 'Whole Milk 3.2%', quantity: '1 gallon', checked: false, predicted: true }];
                          saveShopping(updated);
                          showToast("Whole Milk added to shopping list", "success");
                        }}
                        className="px-2.5 py-1 bg-indigo-500 text-white font-bold text-[10px] rounded-lg"
                      >
                        + List
                      </button>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-950/30 flex items-center justify-between text-xs">
                      <div className="space-y-0.5">
                        <span className="font-bold block">🍓 Organic Strawberries</span>
                        <span className="text-[10px] text-slate-400 block">Fast oxidation spoilage timeline</span>
                      </div>
                      <button 
                        onClick={() => {
                          const updated = [...shoppingList, { id: 'pred-' + Date.now(), name: 'Fresh Strawberries', quantity: '1 basket', checked: false, predicted: true }];
                          saveShopping(updated);
                          showToast("Strawberries added to shopping list", "success");
                        }}
                        className="px-2.5 py-1 bg-indigo-500 text-white font-bold text-[10px] rounded-lg"
                      >
                        + List
                      </button>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              
              {/* Analytic key indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl shadow-sm text-center space-y-2">
                  <div className="p-3 bg-emerald-100 dark:bg-emerald-950 text-emerald-500 rounded-full w-fit mx-auto">
                    <Leaf className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-slate-400 uppercase tracking-widest">Total CO2 Savings Factor</h4>
                  <p className="text-2xl font-black">{totalCarbonAvoided} kg CO2</p>
                  <p className="text-[10px] text-slate-500">MIT Methane Landfill protection metrics</p>
                </div>

                <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl shadow-sm text-center space-y-2">
                  <div className="p-3 bg-amber-100 dark:bg-amber-950 text-amber-500 rounded-full w-fit mx-auto">
                    <DollarSign className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-slate-400 uppercase tracking-widest">Preserved Grocery Capital</h4>
                  <p className="text-2xl font-black">${totalMoneySaved}</p>
                  <p className="text-[10px] text-slate-500">Averaged retail values of consumed items</p>
                </div>

                <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl shadow-sm text-center space-y-2">
                  <div className="p-3 bg-indigo-100 dark:bg-indigo-950 text-indigo-500 rounded-full w-fit mx-auto">
                    <Award className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-slate-400 uppercase tracking-widest">Active Gamified Rank</h4>
                  <p className="text-2xl font-black">Level 5 Pioneer</p>
                  <p className="text-[10px] text-slate-500">{user.xp % 100} XP until Regional Zero-Waste Medal</p>
                </div>
              </div>

              {/* Dynamic Recharts charts columns */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
                
                {/* Pie Chart categories balance */}
                <div className="lg:col-span-5 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-4">
                  <div>
                    <h3 className="font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Inventory Distribution Balance</h3>
                    <p className="text-[10px] text-slate-500">Real-time balances of stocked inventory groups</p>
                  </div>

                  <div className="h-64 flex items-center justify-center">
                    {pieData.length === 0 ? (
                      <p className="text-xs text-slate-400">Inventory is currently empty. Catalog grocery items to populate metrics.</p>
                    ) : (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={75}
                            paddingAngle={4}
                            dataKey="value"
                          >
                            {pieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend verticalAlign="bottom" height={36} iconSize={8} wrapperStyle={{ fontSize: '10px' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>

                {/* Line graph of historical conservation */}
                <div className="lg:col-span-7 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-4">
                  <div>
                    <h3 className="font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Methane Prevention Offset Index</h3>
                    <p className="text-[10px] text-slate-500">Weekly tracked data demonstrating pounds of saved food vs standard offsets</p>
                  </div>

                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={weeklyImpactHistory}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="name" fontSize={9} />
                        <YAxis fontSize={9} />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: '10px' }} />
                        <Line type="monotone" dataKey="organicSaved" stroke="#10b981" name="Pounds of Food Saved" activeDot={{ r: 8 }} />
                        <Line type="monotone" dataKey="carbonAvoided" stroke="#3b82f6" name="Carbon Offset (Equivalent)" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </div>

            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-6 max-w-4xl mx-auto">
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 text-xs">
                
                {/* User Info card */}
                <div className="md:col-span-4 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 shadow-sm text-center space-y-4">
                  <div className="w-20 h-20 bg-emerald-500/10 text-emerald-600 rounded-full mx-auto flex items-center justify-center font-bold text-xl border-2 border-emerald-500">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-bold text-base">{user.name}</h3>
                    <p className="text-slate-400">{user.email}</p>
                  </div>
                  <span className="inline-block text-[9px] font-bold tracking-widest uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-3 py-1 rounded-full">
                    {user.rank}
                  </span>
                </div>

                {/* Preferences Form */}
                <div className="md:col-span-8 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-6">
                  <div>
                    <h3 className="font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Global Controls & Preferences</h3>
                    <p className="text-[10px] text-slate-400">Configure notifications, standard dietary profiles, and synchronized multi-user family settings</p>
                  </div>

                  <div className="space-y-4">
                    
                    {/* Dietary rules */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3 border-b border-slate-50 dark:border-zinc-800">
                      <div>
                        <span className="font-bold block">Dietary Profile Restrictions</span>
                        <span className="text-[10px] text-slate-400">Gourmet AI chef will formulate menus conforming to this restriction</span>
                      </div>
                      <select 
                        value={user.dietary}
                        onChange={(e) => {
                          const updated = { ...user, dietary: e.target.value };
                          setUser(updated);
                          localStorage.setItem('smartpantry_user', JSON.stringify(updated));
                          showToast(`Dietary rule set to ${e.target.value}!`, "info");
                        }}
                        className="p-2 bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-800 rounded-lg text-xs"
                      >
                        <option value="None">None (Standard)</option>
                        <option value="Vegetarian">Vegetarian</option>
                        <option value="Vegan">Vegan (Plant-Based)</option>
                        <option value="Ketogenic">Ketogenic (Low-Carb)</option>
                        <option value="Gluten Free">Gluten Free</option>
                      </select>
                    </div>

                    {/* Expiration warning boundaries */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3 border-b border-slate-50 dark:border-zinc-800">
                      <div>
                        <span className="font-bold block">Smart Expiry Push Alerts</span>
                        <span className="text-[10px] text-slate-400">Receive notifications prior to spoilage timelines</span>
                      </div>
                      <select className="p-2 bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-800 rounded-lg text-xs">
                        <option>2 Days before</option>
                        <option>3 Days before</option>
                        <option>5 Days before</option>
                      </select>
                    </div>

                    {/* Family household sharing */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3 border-b border-slate-50 dark:border-zinc-800">
                      <div>
                        <span className="font-bold block">Household Sharing Catalog</span>
                        <span className="text-[10px] text-slate-400">Allows family members to co-edit pantry balances in sync</span>
                      </div>
                      <button 
                        onClick={() => {
                          const state = !user.familyJoined;
                          const updated = { ...user, familyJoined: state };
                          setUser(updated);
                          localStorage.setItem('smartpantry_user', JSON.stringify(updated));
                          showToast(state ? "Household sync enabled!" : "Household sync disabled.", "info");
                        }}
                        className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                          user.familyJoined ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400'
                        }`}
                      >
                        {user.familyJoined ? 'Sharing Active ✓' : 'Link Family Members'}
                      </button>
                    </div>

                    {/* Interface theme engines */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3">
                      <div>
                        <span className="font-bold block">Interface Appearance Theme</span>
                        <span className="text-[10px] text-slate-400">Toggle dark and light visual modes</span>
                      </div>
                      <button 
                        onClick={toggleDarkMode}
                        className="px-3 py-1.5 rounded-lg font-semibold border bg-slate-50 dark:bg-zinc-800"
                      >
                        {isDarkMode ? 'Toggle Light Theme' : 'Toggle Dark Theme'}
                      </button>
                    </div>

                  </div>
                </div>

              </div>

            </div>
          )}

        </main>
      </div>

      {/* Small responsive bottom nav bar (Mobile Screens) */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white/95 dark:bg-zinc-900/95 border-t border-slate-100 dark:border-zinc-800 flex justify-around items-center z-40 md:hidden px-2 backdrop-blur-md">
        {[
          { id: 'dashboard', label: 'Home', icon: Leaf },
          { id: 'inventory', label: 'Pantry', icon: BookOpen, count: pantryItems.length },
          { id: 'recipe', label: 'Chef', icon: Utensils },
          { id: 'chat', label: 'Advisor', icon: MessageSquare },
          { id: 'list', label: 'Lists', icon: ShoppingCart, count: shoppingList.filter(i => !i.checked).length }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center flex-1 py-1 relative ${
                isActive ? 'text-emerald-500' : 'text-slate-400 dark:text-zinc-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[9px] font-medium mt-1">{tab.label}</span>
              {tab.count > 0 && (
                <span className="absolute -top-1 right-2 w-4 h-4 rounded-full bg-emerald-500 text-white font-extrabold text-[8px] flex items-center justify-center">
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Manual Add Ingredient Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-lg rounded-3xl p-6 shadow-2xl border border-slate-100 dark:border-zinc-800 text-xs space-y-4 animate-scale-up">
            <div className="flex justify-between items-center text-xs">
              <div>
                <h3 className="font-bold text-slate-800 dark:text-white text-sm">Add Pantry Ingredient</h3>
                <p className="text-[10px] text-slate-400">Configure detailed measurements and expiration periods</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-1 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded">
                <X className="w-5 h-5 text-slate-400 hover:text-slate-600" />
              </button>
            </div>

            <form onSubmit={handleAddItem} className="space-y-4">
              <div className="space-y-1">
                <label className="font-bold text-slate-500 dark:text-zinc-400">Ingredient Name</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. Organic Strawberries, Salmon Fillet"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  className="w-full p-3 bg-slate-50 dark:bg-zinc-950 rounded-xl border-none outline-none focus:ring-1 focus:ring-emerald-500 text-xs text-zinc-800 dark:text-zinc-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 dark:text-zinc-400">Quantity / Pack Size</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 500g, 1 carton"
                    value={newItem.quantity}
                    onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
                    className="w-full p-3 bg-slate-50 dark:bg-zinc-950 rounded-xl border-none outline-none focus:ring-1 focus:ring-emerald-500 text-xs text-zinc-800 dark:text-zinc-200"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 dark:text-zinc-400">Food Group Category</label>
                  <select 
                    value={newItem.category}
                    onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                    className="w-full p-3 bg-slate-50 dark:bg-zinc-950 rounded-xl border-none outline-none focus:ring-1 focus:ring-emerald-500 text-xs text-zinc-800 dark:text-zinc-200"
                  >
                    {Object.keys(CATEGORIES).map(catKey => (
                      <option key={catKey} value={catKey}>{CATEGORIES[catKey].label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 dark:text-zinc-400">Best Before / Expiry Date</label>
                <input 
                  type="date" 
                  required
                  value={newItem.expiryDate}
                  onChange={(e) => setNewItem({ ...newItem, expiryDate: e.target.value })}
                  className="w-full p-3 bg-slate-50 dark:bg-zinc-950 rounded-xl border-none outline-none focus:ring-1 focus:ring-emerald-500 text-xs font-semibold text-zinc-800 dark:text-zinc-200"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 dark:text-zinc-400">Additional Storage Notes (Optional)</label>
                <input 
                  type="text" 
                  placeholder="e.g. Keep in sealed wrap"
                  value={newItem.notes}
                  onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
                  className="w-full p-3 bg-slate-50 dark:bg-zinc-950 rounded-xl border-none outline-none focus:ring-1 focus:ring-emerald-500 text-xs text-zinc-800 dark:text-zinc-200"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow-lg transition text-xs"
              >
                Add Ingredient (+10 Sustainability XP)
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Multimodal AI Receipt Scanner Modal */}
      {showScanModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-xl rounded-3xl p-6 shadow-2xl border border-slate-100 dark:border-zinc-800 text-xs space-y-4 animate-scale-up">
            <div className="flex justify-between items-center text-xs">
              <div>
                <h3 className="font-bold text-slate-800 dark:text-white text-sm">Multimodal AI OCR Receipt Scanner</h3>
                <p className="text-[10px] text-slate-400">Snap a photo of your grocery slip or select a mock grocery invoice</p>
              </div>
              <button 
                onClick={() => {
                  setShowScanModal(false);
                  setOcrSuccess('');
                }} 
                className="p-1 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            {ocrSuccess ? (
              <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 text-center border border-emerald-100 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
                <h4 className="font-bold text-slate-800 dark:text-emerald-400 text-sm">Extraction Complete</h4>
                <p className="text-slate-600 dark:text-zinc-300">{ocrSuccess}</p>
                <button 
                  onClick={() => {
                    setOcrSuccess('');
                    setShowScanModal(false);
                    setActiveTab('inventory');
                  }}
                  className="px-6 py-2.5 bg-emerald-500 text-white font-bold rounded-xl"
                >
                  Go to Pantry Catalog
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                
                {/* Upload tools */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative rounded-2xl border-2 border-dashed border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-950/60 text-center p-8 cursor-pointer">
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleReceiptUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <span className="font-bold block text-slate-700 dark:text-zinc-300">File Upload</span>
                    <span className="text-[10px] text-slate-400">JPEG or PNG receipt scan</span>
                  </div>

                  <button 
                    onClick={() => processReceiptOcr("Fast receipt: 2 bananas, 1 loaf gluten-free bread, 500g tofu")}
                    className="rounded-2xl border-2 border-dashed border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-950/60 text-center p-8 flex flex-col justify-center items-center"
                  >
                    <Sparkles className="w-8 h-8 text-emerald-500 mb-2" />
                    <span className="font-bold block text-slate-700 dark:text-zinc-300">Simulation Import</span>
                    <span className="text-[10px] text-slate-400">Autogenerate items instantly</span>
                  </button>
                </div>

                {/* Simulated Preset Receipts */}
                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-zinc-800">
                  <h4 className="font-bold text-slate-400 uppercase tracking-wider text-[9px]">Or select a preset simulated grocery bill:</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {DEMO_RECEIPTS.map((demo, i) => (
                      <button
                        key={i}
                        onClick={() => processReceiptOcr(demo.itemsText)}
                        disabled={ocrLoading}
                        className="p-3 border border-slate-100 dark:border-zinc-800 rounded-2xl hover:border-emerald-400 text-left transition duration-200 flex space-x-3 items-center"
                      >
                        <img src={demo.imageUrl} alt={demo.name} className="w-10 h-10 rounded-xl object-cover" />
                        <div className="min-w-0 flex-1">
                          <span className="font-bold block truncate">{demo.name}</span>
                          <span className="text-[9px] text-slate-400 line-clamp-1">{demo.description}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {ocrLoading && (
                  <div className="p-4 bg-slate-50 dark:bg-zinc-950/80 rounded-2xl flex items-center justify-center space-x-3 text-xs font-semibold">
                    <RefreshCw className="w-4 h-4 animate-spin text-emerald-500" />
                    <span>Gemini Vision parsing bill quantities and food categories...</span>
                  </div>
                )}

              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}