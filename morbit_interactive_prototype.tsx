import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Home,
  Target,
  BarChart3,
  Sparkles,
  User,
  Plus,
  ChevronRight,
  ChevronLeft,
  Check,
  CheckCircle2,
  ShieldCheck,
  Lock,
  Trash2,
  Edit3,
  RotateCcw,
  Send,
  AlertCircle,
  Info,
  X,
  SlidersHorizontal,
  History,
  KeyRound,
  UserX,
  ArrowUpRight,
  BookOpen,
  Calendar
} from 'lucide-react';

// ============================================================================
// INITIAL SAMPLE DATA (Mathematically Consistent — Dec 1–27, 2026)
// ============================================================================
const INITIAL_TRANSACTIONS = [
  // Income (Total = ₹32,000)
  {
    id: 'inc-1',
    type: 'income',
    amount: 32000,
    source: 'Salary',
    description: 'December salary',
    date: '2026-12-01',
    repeat: 'Monthly',
    note: 'December salary',
    origin: 'Manual'
  },
  // Expenses (Total = ₹7,320 -> Home Recorded = ₹24,680)
  // Food (Total = ₹3,000; Nov 1–27 baseline = ₹2,500 -> up ₹500 / 20%)
  {
    id: 'exp-1',
    type: 'expense',
    amount: 350,
    category: 'Food',
    description: 'Groceries',
    date: '2026-12-27',
    note: 'Vegetables',
    origin: 'Manual'
  },
  {
    id: 'exp-2',
    type: 'expense',
    amount: 1150,
    category: 'Food',
    description: 'Weekly groceries',
    date: '2026-12-15',
    note: '',
    origin: 'Manual'
  },
  {
    id: 'exp-3',
    type: 'expense',
    amount: 650,
    category: 'Food',
    description: 'Cafe & snacks',
    date: '2026-12-22',
    note: '',
    origin: 'Manual'
  },
  {
    id: 'exp-4',
    type: 'expense',
    amount: 500,
    category: 'Food',
    description: 'Lunch with friends',
    date: '2026-12-09',
    note: '',
    origin: 'Manual'
  },
  {
    id: 'exp-5',
    type: 'expense',
    amount: 350,
    category: 'Food',
    description: 'Fresh produce',
    date: '2026-12-03',
    note: '',
    origin: 'Manual'
  },
  // Bills (Total = ₹2,500)
  {
    id: 'exp-6',
    type: 'expense',
    amount: 1200,
    category: 'Bills',
    description: 'Electricity',
    date: '2026-12-12',
    note: '',
    origin: 'Manual'
  },
  {
    id: 'exp-7',
    type: 'expense',
    amount: 1300,
    category: 'Bills',
    description: 'Wi-Fi & mobile',
    date: '2026-12-05',
    note: '',
    origin: 'Manual'
  },
  // Travel (Total = ₹1,220)
  {
    id: 'exp-8',
    type: 'expense',
    amount: 600,
    category: 'Travel',
    description: 'Bus pass',
    date: '2026-12-20',
    note: '',
    origin: 'Manual'
  },
  {
    id: 'exp-9',
    type: 'expense',
    amount: 620,
    category: 'Travel',
    description: 'Metro & auto',
    date: '2026-12-14',
    note: '',
    origin: 'Manual'
  },
  // Other (Total = ₹600)
  {
    id: 'exp-10',
    type: 'expense',
    amount: 600,
    category: 'Other',
    description: 'Stationery & books',
    date: '2026-12-10',
    note: '',
    origin: 'Manual'
  }
];

const INITIAL_GOALS = [
  {
    id: 'goal-laptop',
    name: 'Laptop',
    saved: 18000,
    target: 60000,
    targetDate: 'December 2027',
    monthsToTarget: 12,
    monthlyPlan: 3500,
    projectedDate: 'December 2027',
    referencePrice: 60000,
    referencePriceNote: 'Entered by you · 1 Dec 2026',
    color: '#109D8E',
    status: 'active',
    contributions: [
      { id: 'c1', amount: 10000, date: '15 Oct 2026', note: 'Initial savings' },
      { id: 'c2', amount: 4500, date: '05 Nov 2026', note: 'November transfer' },
      { id: 'c3', amount: 3500, date: '02 Dec 2026', note: 'December plan' }
    ]
  },
  {
    id: 'goal-emergency',
    name: 'Emergency fund',
    saved: 12000,
    target: 30000,
    targetDate: 'June 2027',
    monthsToTarget: 6,
    monthlyPlan: 3000,
    projectedDate: 'June 2027',
    referencePrice: null,
    referencePriceNote: null,
    color: '#5B3DF5',
    status: 'active',
    contributions: [
      { id: 'c4', amount: 9000, date: '01 Nov 2026', note: 'Starting buffer' },
      { id: 'c5', amount: 3000, date: '02 Dec 2026', note: 'Monthly save' }
    ]
  },
  {
    id: 'goal-trip',
    name: 'Mountain trip',
    saved: 6000,
    target: 25000,
    targetDate: 'October 2027',
    monthsToTarget: 10,
    monthlyPlan: 1900,
    projectedDate: 'October 2027',
    referencePrice: 25000,
    referencePriceNote: 'Entered by you · 10 Nov 2026',
    color: '#F5C266',
    status: 'active',
    contributions: [
      { id: 'c6', amount: 4100, date: '10 Nov 2026', note: 'Freelance bonus' },
      { id: 'c7', amount: 1900, date: '05 Dec 2026', note: 'Monthly save' }
    ]
  },
  {
    id: 'goal-case',
    name: 'Phone case',
    saved: 1500,
    target: 1500,
    targetDate: 'November 2026',
    monthsToTarget: 0,
    monthlyPlan: 1500,
    projectedDate: 'November 2026',
    completedDate: 'Nov 2026',
    referencePrice: 1500,
    referencePriceNote: 'Entered by you · 01 Nov 2026',
    color: '#109D8E',
    status: 'completed',
    contributions: [
      { id: 'c8', amount: 1500, date: '12 Nov 2026', note: 'Full amount saved' }
    ]
  }
];

const NOV_FOOD_BASELINE = 2500;

const CATEGORY_COLORS = {
  Food: '#5B3DF5',
  Bills: '#109D8E',
  Travel: '#F5C266',
  Other: '#FF8A75'
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================
const formatINR = (num) => {
  const safe = Number.isFinite(num) ? Math.round(num) : 0;
  return '₹' + safe.toLocaleString('en-IN');
};

const formatDisplayDate = (isoDate) => {
  if (!isoDate) return '';
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const day = parseInt(parts[2], 10);
  const monthIdx = parseInt(parts[1], 10) - 1;
  return `${day} ${months[monthIdx] || ''} ${parts[0]}`;
};

const formatShortDate = (isoDate) => {
  if (!isoDate) return '';
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const day = parseInt(parts[2], 10);
  const monthIdx = parseInt(parts[1], 10) - 1;
  return `${day} ${months[monthIdx] || ''}`;
};

const getTimestamp = () => {
  const now = new Date();
  return now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ' · 27 Dec 2026';
};

// ============================================================================
// CUSTOM SVG BRAND LOGO (MOrbit)
// ============================================================================
const MOrbitLogo = ({ compact = false }) => (
  <div className="flex items-center gap-2 select-none">
    <svg
      width={compact ? 26 : 30}
      height={compact ? 22 : 26}
      viewBox="0 0 36 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="MOrbit logo"
    >
      {/* First rising arch + higher second rising arch forming 'M' */}
      <path
        d="M4 25V14.5C4 10.91 6.91 8 10.5 8C14.09 8 17 10.91 17 14.5V25"
        stroke="#5B3DF5"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 25V11C17 7.13 20.13 4 24 4C27.87 4 31 7.13 31 11V25"
        stroke="#5B3DF5"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Milestone Lime dot moving ahead */}
      <circle cx="32.5" cy="4.5" r="3.2" fill="#C5F25A" />
    </svg>
    <span
      className="font-bold tracking-tight"
      style={{
        color: '#15123A',
        fontSize: compact ? '16px' : '18px',
        letterSpacing: '-0.02em'
      }}
    >
      MOrbit
    </span>
  </div>
);

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Core Data State
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [goals, setGoals] = useState(INITIAL_GOALS);

  // Navigation State
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'goals' | 'insights' | 'ai' | 'profile'
  const [subScreen, setSubScreen] = useState(null); // string or null
  const [selectedEntryId, setSelectedEntryId] = useState(null);
  const [selectedGoalId, setSelectedGoalId] = useState('goal-laptop');
  const [selectedInsightCategory, setSelectedInsightCategory] = useState(null);

  // Draft Transaction Form State
  const [txForm, setTxForm] = useState({
    id: null,
    type: 'expense',
    amount: '',
    category: 'Food',
    source: 'Salary',
    description: '',
    date: '2026-12-27',
    repeat: 'Monthly',
    note: ''
  });
  const [txError, setTxError] = useState('');

  // Goals UI State
  const [goalTabFilter, setGoalTabFilter] = useState('active'); // 'active' | 'completed'
  const [newGoalForm, setNewGoalForm] = useState({
    name: '',
    target: '',
    targetDate: 'December 2027',
    saved: '',
    referencePrice: ''
  });
  const [newGoalError, setNewGoalError] = useState('');
  const [progressAmount, setProgressAmount] = useState('');
  const [progressNote, setProgressNote] = useState('');
  const [showProgressModal, setShowProgressModal] = useState(false);

  // AI & Consent State Machine
  const [aiAccessEnabled, setAiAccessEnabled] = useState(true);
  const [chatMessages, setChatMessages] = useState([
    {
      id: 'm-welcome',
      sender: 'morbit',
      text: 'Hi Asha. Ask about your December spending or savings goals. I only use your recorded figures and clearly separate facts from estimates.'
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [suggestionRested, setSuggestionRested] = useState(false);
  // Strict Consent Stage: null | 'consent1' | 'review_entries' | 'consent2' | 'preview' | 'confirm' | 'updated'
  const [consentStage, setConsentStage] = useState(null);
  const [consentHistory, setConsentHistory] = useState([
    {
      id: 'ch-0',
      action: 'AI access enabled',
      detail: 'Calculated totals and goal progress summaries',
      timestamp: '09:00 AM · 27 Dec 2026',
      status: 'Granted'
    }
  ]);

  // Profile Sub-flows State
  const [resetEmail, setResetEmail] = useState('asha.patel@example.com');
  const [resetStep, setResetStep] = useState(1); // 1: email, 2: code + new pw, 3: done
  const [resetCode, setResetCode] = useState('');
  const [resetNewPw, setResetNewPw] = useState('');
  const [deleteCode, setDeleteCode] = useState('');
  const [deleteConfirmed, setDeleteConfirmed] = useState(false);
  const [accountDeleted, setAccountDeleted] = useState(false);

  // Toast Notification
  const [toast, setToast] = useState(null);

  // Hackathon Demo Guide Progress
  const [demoSteps, setDemoSteps] = useState({
    step1: false, // Add a Food expense and confirm it
    step2: false, // Observe Home & Insights totals update live
    step3: false, // Ask AI: "How is my laptop goal?"
    step4: false, // Give Consent 1, then separately Consent 2
    step5: false  // Compare ₹3,500 vs ₹4,000/month and confirm or keep plan
  });
  const [showMobileGuide, setShowMobileGuide] = useState(false);

  const chatEndRef = useRef(null);

  // ============================================================================
  // DERIVED CALCULATIONS (Deterministic — Application Code Calculates Everything)
  // ============================================================================
  const { totalIncome, totalExpenses, recordedNet, categoryTotals, foodExpenses } = useMemo(() => {
    let inc = 0;
    let exp = 0;
    const cats = { Food: 0, Bills: 0, Travel: 0, Other: 0 };
    const foods = [];

    transactions.forEach((t) => {
      if (t.type === 'income') {
        inc += t.amount;
      } else {
        exp += t.amount;
        if (cats[t.category] !== undefined) {
          cats[t.category] += t.amount;
        } else {
          cats.Other += t.amount;
        }
        if (t.category === 'Food') {
          foods.push(t);
        }
      }
    });

    return {
      totalIncome: inc,
      totalExpenses: exp,
      recordedNet: inc - exp,
      categoryTotals: cats,
      foodExpenses: foods
    };
  }, [transactions]);

  // Rule-based Suggestion Trigger: Food rise >= 15% AND >= ₹300 AND >= 5 entries
  const foodDiff = categoryTotals.Food - NOV_FOOD_BASELINE;
  const foodPct = Math.round((foodDiff / NOV_FOOD_BASELINE) * 100);
  const foodTriggerActive = foodDiff >= 300 && foodPct >= 15 && foodExpenses.length >= 5;

  const laptopGoal = useMemo(
    () => goals.find((g) => g.id === 'goal-laptop') || goals[0],
    [goals]
  );

  // Dynamic Scenario Calculation for Laptop Goal
  const laptopRemaining = Math.max(0, laptopGoal.target - laptopGoal.saved);
  const laptopScenarioMonthly = 4000;
  const laptopScenarioFullMonths = Math.floor(laptopRemaining / laptopScenarioMonthly);
  const laptopScenarioRemainder = laptopRemaining % laptopScenarioMonthly;
  const laptopScenarioTotalContribs = Math.ceil(laptopRemaining / laptopScenarioMonthly);

  // Check for duplicate expense in form
  const isDuplicateDraft = useMemo(() => {
    const amt = parseFloat(txForm.amount);
    if (!amt || txForm.id) return false;
    return transactions.some(
      (t) =>
        t.type === txForm.type &&
        t.amount === amt &&
        t.date === txForm.date &&
        (txForm.type === 'expense' ? t.category === txForm.category : t.source === txForm.source)
    );
  }, [txForm, transactions]);

  // Auto-mark Step 2 when user visits Insights after adding a Food expense
  useEffect(() => {
    if (demoSteps.step1 && activeTab === 'insights' && !demoSteps.step2) {
      setDemoSteps((prev) => ({ ...prev, step2: true }));
    }
  }, [activeTab, demoSteps.step1, demoSteps.step2]);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, activeTab, subScreen]);

  // ============================================================================
  // HANDLERS
  // ============================================================================
  const showToastMessage = (message, actionLabel = null, onAction = null) => {
    setToast({ message, actionLabel, onAction });
    setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 4500);
  };

  const logConsent = (action, detail, status) => {
    setConsentHistory((prev) => [
      {
        id: 'ch-' + Date.now(),
        action,
        detail,
        timestamp: getTimestamp(),
        status
      },
      ...prev
    ]);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSubScreen(null);
    setSelectedInsightCategory(null);
    if (tab !== 'ai') {
      // Keep consent stage if user leaves? Better to reset transient consent screens so flow stays explicit
      setConsentStage(null);
    }
  };

  const handleResetDemo = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setGoals(INITIAL_GOALS);
    setActiveTab('home');
    setSubScreen(null);
    setSelectedInsightCategory(null);
    setAiAccessEnabled(true);
    setSuggestionRested(false);
    setConsentStage(null);
    setAccountDeleted(false);
    setResetStep(1);
    setChatMessages([
      {
        id: 'm-welcome',
        sender: 'morbit',
        text: 'Hi Asha. Ask about your December spending or savings goals. I only use your recorded figures and clearly separate facts from estimates.'
      }
    ]);
    setConsentHistory([
      {
        id: 'ch-0',
        action: 'AI access enabled',
        detail: 'Calculated totals and goal progress summaries',
        timestamp: '09:00 AM · 27 Dec 2026',
        status: 'Granted'
      }
    ]);
    setDemoSteps({
      step1: false,
      step2: false,
      step3: false,
      step4: false,
      step5: false
    });
    showToastMessage('Demo data reset to December 2026 baseline.');
  };

  // Transaction Add / Edit / Delete
  const openAddExpense = () => {
    setTxError('');
    setTxForm({
      id: null,
      type: 'expense',
      amount: '',
      category: 'Food',
      source: 'Salary',
      description: '',
      date: '2026-12-27',
      repeat: 'Once',
      note: ''
    });
    setActiveTab('home');
    setSubScreen('add_expense');
  };

  const openAddIncome = () => {
    setTxError('');
    setTxForm({
      id: null,
      type: 'income',
      amount: '',
      category: 'Food',
      source: 'Salary',
      description: '',
      date: '2026-12-27',
      repeat: 'Monthly',
      note: ''
    });
    setActiveTab('home');
    setSubScreen('add_income');
  };

  const openEditEntry = (entry) => {
    setTxError('');
    setTxForm({
      id: entry.id,
      type: entry.type,
      amount: String(entry.amount),
      category: entry.category || 'Food',
      source: entry.source || 'Salary',
      description: entry.description || '',
      date: entry.date,
      repeat: entry.repeat || 'Monthly',
      note: entry.note || ''
    });
    setActiveTab('home');
    setSubScreen(entry.type === 'expense' ? 'add_expense' : 'add_income');
  };

  const handleReviewTx = () => {
    const amt = parseFloat(txForm.amount);
    if (!amt || amt <= 0) {
      setTxError('Please enter a positive amount greater than ₹0.');
      return;
    }
    if (txForm.type === 'expense' && !txForm.description.trim()) {
      setTxError('Please describe what this expense was for.');
      return;
    }
    setTxError('');
    setSubScreen('confirm_tx');
  };

  const handleConfirmSaveTx = () => {
    const amt = Math.round(parseFloat(txForm.amount));
    const isEdit = Boolean(txForm.id);
    const savedId = txForm.id || `${txForm.type === 'expense' ? 'exp' : 'inc'}-${Date.now()}`;

    const newRecord = {
      id: savedId,
      type: txForm.type,
      amount: amt,
      category: txForm.type === 'expense' ? txForm.category : undefined,
      source: txForm.type === 'income' ? txForm.source : undefined,
      description:
        txForm.type === 'expense'
          ? txForm.description.trim()
          : txForm.note.trim() || `${txForm.source} income`,
      date: txForm.date,
      repeat: txForm.type === 'income' ? txForm.repeat : undefined,
      note: txForm.note.trim(),
      origin: 'Manual'
    };

    if (isEdit) {
      setTransactions((prev) => prev.map((t) => (t.id === savedId ? newRecord : t)));
    } else {
      setTransactions((prev) => [newRecord, ...prev]);
    }

    if (txForm.type === 'expense' && txForm.category === 'Food' && !isEdit) {
      setDemoSteps((prev) => ({ ...prev, step1: true }));
    }

    setSubScreen(null);
    showToastMessage(
      txForm.type === 'expense'
        ? isEdit
          ? 'Expense updated.'
          : 'Expense saved.'
        : isEdit
          ? 'Income updated.'
          : 'Income saved.',
      'View entry',
      () => {
        setSelectedEntryId(savedId);
        setActiveTab('home');
        setSubScreen('entry_list');
      }
    );
  };

  const handleConfirmDeleteTx = () => {
    if (!selectedEntryId) return;
    setTransactions((prev) => prev.filter((t) => t.id !== selectedEntryId));
    setSelectedEntryId(null);
    setSubScreen('entry_list');
    showToastMessage('Entry deleted and totals recalculated.');
  };

  // Goals Handlers
  const handleCreateGoal = () => {
    const targetVal = Math.round(parseFloat(newGoalForm.target));
    const savedVal = newGoalForm.saved ? Math.round(parseFloat(newGoalForm.saved)) : 0;
    if (!newGoalForm.name.trim()) {
      setNewGoalError('Please enter a goal name.');
      return;
    }
    if (!targetVal || targetVal <= 0) {
      setNewGoalError('Target amount must be greater than ₹0.');
      return;
    }
    if (savedVal < 0 || savedVal > targetVal) {
      setNewGoalError('Saved amount must be between ₹0 and target.');
      return;
    }
    const remaining = targetVal - savedVal;
    const months = 12;
    const monthly = Math.ceil(remaining / months);
    const created = {
      id: 'goal-' + Date.now(),
      name: newGoalForm.name.trim(),
      saved: savedVal,
      target: targetVal,
      targetDate: newGoalForm.targetDate || 'December 2027',
      monthsToTarget: months,
      monthlyPlan: monthly,
      projectedDate: newGoalForm.targetDate || 'December 2027',
      referencePrice: newGoalForm.referencePrice ? Math.round(parseFloat(newGoalForm.referencePrice)) : null,
      referencePriceNote: newGoalForm.referencePrice ? 'Entered by you · 27 Dec 2026' : null,
      color: '#109D8E',
      status: 'active',
      contributions:
        savedVal > 0
          ? [{ id: 'c-' + Date.now(), amount: savedVal, date: '27 Dec 2026', note: 'Initial saved' }]
          : []
    };
    setGoals((prev) => [created, ...prev]);
    setNewGoalForm({ name: '', target: '', targetDate: 'December 2027', saved: '', referencePrice: '' });
    setNewGoalError('');
    setSelectedGoalId(created.id);
    setSubScreen('goal_detail');
    showToastMessage(`Goal "${created.name}" created.`);
  };

  const handleAddGoalProgress = (goalId) => {
    const addVal = Math.round(parseFloat(progressAmount));
    if (!addVal || addVal <= 0) return;
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id !== goalId) return g;
        const nextSaved = Math.min(g.target, g.saved + addVal);
        const rem = Math.max(0, g.target - nextSaved);
        const nextMonthly = g.monthsToTarget > 0 ? Math.ceil(rem / g.monthsToTarget) : g.monthlyPlan;
        return {
          ...g,
          saved: nextSaved,
          monthlyPlan: nextMonthly,
          contributions: [
            {
              id: 'c-' + Date.now(),
              amount: addVal,
              date: '27 Dec 2026',
              note: progressNote.trim() || 'Manual contribution'
            },
            ...g.contributions
          ]
        };
      })
    );
    setProgressAmount('');
    setProgressNote('');
    setShowProgressModal(false);
    showToastMessage('Goal progress updated.');
  };

  const handleMarkGoalComplete = (goalId) => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === goalId ? { ...g, status: 'completed', completedDate: 'Dec 2026' } : g
      )
    );
    setGoalTabFilter('completed');
    setSubScreen(null);
    showToastMessage('Goal marked as completed. History kept.');
  };

  const handleReopenGoal = (goalId) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === goalId ? { ...g, status: 'active' } : g))
    );
    setGoalTabFilter('active');
    showToastMessage('Goal reopened.');
  };

  // AI Chat Handler (Deterministic, Grounded, Non-judgemental)
  const handleAskAI = (questionText) => {
    const q = (questionText || chatInput).trim();
    if (!q) return;

    const userMsg = { id: 'u-' + Date.now(), sender: 'user', text: q };
    const lower = q.toLowerCase();

    let replyText = '';
    let nextStepAction = null;

    if (lower.includes('invest') || lower.includes('stock') || lower.includes('crypto') || lower.includes('loan')) {
      replyText =
        'MOrbit does not provide investment, stock, or loan advice. I can help you review your recorded income, expenses, and savings goal progress.';
    } else if (lower.includes('laptop')) {
      const pct = Math.round((laptopGoal.saved / laptopGoal.target) * 100);
      const rem = Math.max(0, laptopGoal.target - laptopGoal.saved);
      replyText = `You've saved ${formatINR(laptopGoal.saved)} of ${formatINR(laptopGoal.target)} (${pct}%). ${formatINR(rem)} remains. Saving ${formatINR(laptopGoal.monthlyPlan)} monthly for ${laptopGoal.monthsToTarget} months would reach it by ${laptopGoal.projectedDate} (estimate).`;
      nextStepAction = 'review_expenses';
      setDemoSteps((prev) => ({ ...prev, step3: true }));
    } else if (lower.includes('spend') || lower.includes('spent') || lower.includes('month') || lower.includes('expense')) {
      const topCat = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
      replyText = `From 1–27 December 2026, your recorded expenses total ${formatINR(totalExpenses)} across ${transactions.filter((t) => t.type === 'expense').length} entries. Your largest category is ${topCat[0]} at ${formatINR(topCat[1])}.`;
      if (foodTriggerActive) {
        nextStepAction = 'review_expenses';
      }
    } else if (lower.includes('food')) {
      replyText = `Recorded Food expenses (1–27 Dec 2026) total ${formatINR(categoryTotals.Food)} across ${foodExpenses.length} entries. That is ${foodDiff >= 0 ? 'up ' + formatINR(foodDiff) : 'down ' + formatINR(Math.abs(foodDiff))} (${Math.abs(foodPct)}%) compared with 1–27 November (${formatINR(NOV_FOOD_BASELINE)}).`;
      nextStepAction = 'review_expenses';
    } else if (lower.includes('emergency')) {
      const eg = goals.find((g) => g.id === 'goal-emergency');
      const pct = Math.round((eg.saved / eg.target) * 100);
      replyText = `Your Emergency fund is at ${formatINR(eg.saved)} of ${formatINR(eg.target)} (${pct}%). ${formatINR(eg.target - eg.saved)} remains toward your ${eg.targetDate} target.`;
    } else if (lower.includes('income')) {
      replyText = `Your recorded December income is ${formatINR(totalIncome)}. After ${formatINR(totalExpenses)} in recorded expenses, your recorded December balance is ${formatINR(recordedNet)} (manual records only, not a bank balance).`;
    } else {
      replyText = `Based on your recorded December figures: Income ${formatINR(totalIncome)}, Expenses ${formatINR(totalExpenses)}, and ${goals.filter((g) => g.status === 'active').length} active goals. Try asking "How is my laptop goal?" or "How much did I spend this month?"`;
    }

    const botMsg = {
      id: 'b-' + (Date.now() + 1),
      sender: 'morbit',
      text: replyText,
      nextStepAction
    };

    setChatMessages((prev) => [...prev, userMsg, botMsg]);
    setChatInput('');
  };

  // Consent Flow Transitions
  const handleConsent1Accept = () => {
    logConsent(
      'Consent 1 granted — Review expenses',
      'Food expenses, 1–27 Dec 2026 (session only)',
      'Granted'
    );
    setConsentStage('review_entries');
  };

  const handleConsent1Decline = () => {
    logConsent('Consent 1 declined', 'Food expenses review declined — no changes made', 'Declined');
    setConsentStage(null);
    showToastMessage('No problem. Your current plan is unchanged.');
  };

  const handleConsent2Accept = () => {
    logConsent(
      'Consent 2 granted — Explore adjustment',
      'Optional Laptop goal scenario preview (up to 24 hours)',
      'Granted'
    );
    setDemoSteps((prev) => ({ ...prev, step4: true }));
    setConsentStage('preview');
  };

  const handleConsent2Decline = () => {
    logConsent('Consent 2 declined', 'Goal scenario exploration declined', 'Declined');
    setConsentStage(null);
    showToastMessage('Keeping your current Laptop plan (₹3,500/month).');
  };

  const handleConfirmPlanUpdate = () => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === 'goal-laptop'
          ? {
              ...g,
              monthlyPlan: 4000,
              projectedDate: 'November 2027'
            }
          : g
      )
    );
    logConsent(
      'Final confirmation — Laptop plan updated',
      'Monthly planning amount: ₹3,500 → ₹4,000 · Projected: Nov 2027 (Target Dec 2027 unchanged)',
      'Confirmed'
    );
    setDemoSteps((prev) => ({ ...prev, step5: true }));
    setConsentStage('updated');
    showToastMessage('Laptop planning amount updated to ₹4,000/month.');
  };

  const handleKeepCurrentPlanFromPreview = () => {
    logConsent('Scenario declined — Kept current plan', 'Laptop monthly plan remains ₹3,500/month', 'Kept plan');
    setDemoSteps((prev) => ({ ...prev, step5: true }));
    setConsentStage(null);
    showToastMessage('Current plan kept (₹3,500/month).');
  };

  // ============================================================================
  // RENDER HELPERS FOR EACH SCREEN
  // ============================================================================
  const renderHomeTab = () => {
    // Subscreen: Add / Edit Expense or Income
    if (subScreen === 'add_expense' || subScreen === 'add_income') {
      const isExpense = subScreen === 'add_expense';
      return (
        <div className="p-5 pb-8 animate-fadeIn">
          <button
            onClick={() => setSubScreen(null)}
            className="flex items-center gap-1 text-sm font-medium mb-4"
            style={{ color: '#5B3DF5', minHeight: '44px' }}
          >
            <ChevronLeft className="w-4 h-4" /> Cancel
          </button>

          <h1 className="text-xl font-bold mb-1" style={{ color: '#15123A' }}>
            {txForm.id
              ? isExpense
                ? 'Edit expense'
                : 'Edit income'
              : isExpense
                ? 'Add an expense'
                : 'Add income'}
          </h1>
          <p className="text-xs text-slate-500 mb-5">Manual entry · Nothing is saved until you confirm</p>

          <div className="space-y-4">
            {/* Amount */}
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                Amount (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-semibold text-slate-500">₹</span>
                <input
                  type="number"
                  inputMode="numeric"
                  placeholder={isExpense ? '350' : '32000'}
                  value={txForm.amount}
                  onChange={(e) => setTxForm({ ...txForm, amount: e.target.value })}
                  className="w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-base font-semibold focus:outline-none focus:ring-2"
                  style={{ color: '#15123A', '--tw-ring-color': '#5B3DF5' }}
                />
              </div>
            </div>

            {isExpense ? (
              <>
                {/* What was it for? */}
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                    What was it for?
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Groceries, Evening snacks"
                    value={txForm.description}
                    onChange={(e) => setTxForm({ ...txForm, description: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2"
                    style={{ color: '#15123A', '--tw-ring-color': '#5B3DF5' }}
                  />
                </div>

                {/* Category pills */}
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                    Category
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {['Food', 'Travel', 'Bills', 'Other'].map((cat) => {
                      const active = txForm.category === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setTxForm({ ...txForm, category: cat })}
                          className="py-2.5 rounded-xl text-xs font-semibold transition-all"
                          style={{
                            minHeight: '44px',
                            backgroundColor: active ? '#5B3DF5' : '#F0EDFF',
                            color: active ? '#FFFFFF' : '#15123A'
                          }}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Source pills */}
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                    Source
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Salary', 'Freelance', 'Other'].map((src) => {
                      const active = txForm.source === src;
                      return (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setTxForm({ ...txForm, source: src })}
                          className="py-2.5 rounded-xl text-xs font-semibold transition-all"
                          style={{
                            minHeight: '44px',
                            backgroundColor: active ? '#5B3DF5' : '#F0EDFF',
                            color: active ? '#FFFFFF' : '#15123A'
                          }}
                        >
                          {src}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Repeat pills */}
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                    Repeat
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Once', 'Weekly', 'Monthly'].map((rep) => {
                      const active = txForm.repeat === rep;
                      return (
                        <button
                          key={rep}
                          type="button"
                          onClick={() => setTxForm({ ...txForm, repeat: rep })}
                          className="py-2.5 rounded-xl text-xs font-semibold transition-all"
                          style={{
                            minHeight: '44px',
                            backgroundColor: active ? '#15123A' : '#F0EDFF',
                            color: active ? '#FFFFFF' : '#15123A'
                          }}
                        >
                          {rep}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* Date */}
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                {isExpense ? 'Date' : 'Date received'}
              </label>
              <input
                type="date"
                value={txForm.date}
                onChange={(e) => setTxForm({ ...txForm, date: e.target.value })}
                className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2"
                style={{ color: '#15123A', '--tw-ring-color': '#5B3DF5' }}
              />
            </div>

            {/* Note */}
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                Note (optional)
              </label>
              <input
                type="text"
                placeholder={isExpense ? 'e.g. Vegetables' : 'e.g. December salary'}
                value={txForm.note}
                onChange={(e) => setTxForm({ ...txForm, note: e.target.value })}
                className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2"
                style={{ color: '#15123A', '--tw-ring-color': '#5B3DF5' }}
              />
            </div>

            {/* Duplicate Warning */}
            {isDuplicateDraft && (
              <div
                className="p-3 rounded-xl flex items-start gap-2.5 text-xs"
                style={{ backgroundColor: '#FFF7E6', borderLeft: '4px solid #F5C266', color: '#15123A' }}
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#B47B00' }} />
                <div>
                  <span className="font-semibold">Possible duplicate:</span> An entry with the same amount,{' '}
                  {isExpense ? 'category' : 'source'}, and date already exists. You can still review if intentional.
                </div>
              </div>
            )}

            {/* Validation Error */}
            {txError && (
              <div
                className="p-3 rounded-xl text-xs font-medium"
                style={{ backgroundColor: '#FFF0ED', color: '#B42318', borderLeft: '4px solid #FF8A75' }}
              >
                {txError}
              </div>
            )}

            <button
              onClick={handleReviewTx}
              className="w-full py-3.5 rounded-xl text-sm font-semibold text-white shadow-sm transition-transform active:scale-[0.99]"
              style={{ backgroundColor: '#5B3DF5', minHeight: '48px' }}
            >
              {isExpense ? 'Review expense' : 'Review income'}
            </button>
          </div>
        </div>
      );
    }

    // Subscreen: Confirm Expense / Income
    if (subScreen === 'confirm_tx') {
      const isExpense = txForm.type === 'expense';
      return (
        <div className="p-5 pb-8 animate-fadeIn">
          <h1 className="text-xl font-bold mb-4" style={{ color: '#15123A' }}>
            {isExpense ? 'Confirm expense' : 'Confirm income'}
          </h1>

          {/* Lavender summary card */}
          <div className="p-4 rounded-2xl mb-4" style={{ backgroundColor: '#F0EDFF' }}>
            <div className="text-sm font-bold" style={{ color: '#15123A' }}>
              {isExpense ? `Expense · ${txForm.category}` : `Income · ${txForm.source}`}
            </div>
            <div className="text-sm mt-0.5" style={{ color: '#15123A' }}>
              {isExpense ? txForm.description : txForm.note || `${txForm.source} (${txForm.repeat})`}
            </div>
            <div className="text-xs text-slate-600 mt-1">
              {formatDisplayDate(txForm.date)} · Manual
            </div>
          </div>

          {/* Deep Navy amount card */}
          <div className="p-5 rounded-2xl mb-5 text-white" style={{ backgroundColor: '#15123A' }}>
            <div className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: '#C5F25A' }}>
              AMOUNT
            </div>
            <div className="text-3xl font-bold mt-1">{formatINR(parseFloat(txForm.amount) || 0)}</div>
            <div className="text-xs text-slate-300 mt-1.5">Nothing is saved yet</div>
          </div>

          <button
            onClick={handleConfirmSaveTx}
            className="w-full py-3.5 rounded-xl text-sm font-semibold text-white shadow-sm transition-transform active:scale-[0.99]"
            style={{ backgroundColor: '#5B3DF5', minHeight: '48px' }}
          >
            Confirm and save
          </button>

          <button
            onClick={() => setSubScreen(isExpense ? 'add_expense' : 'add_income')}
            className="w-full py-3 mt-2 text-sm font-semibold"
            style={{ color: '#5B3DF5', minHeight: '44px' }}
          >
            Back to edit
          </button>
        </div>
      );
    }

    // Subscreen: Entry List
    if (subScreen === 'entry_list') {
      return (
        <div className="p-5 pb-8 animate-fadeIn">
          <button
            onClick={() => setSubScreen(null)}
            className="flex items-center gap-1 text-sm font-medium mb-3"
            style={{ color: '#5B3DF5', minHeight: '44px' }}
          >
            <ChevronLeft className="w-4 h-4" /> Back to Home
          </button>
          <h1 className="text-xl font-bold mb-1" style={{ color: '#15123A' }}>
            Your entries
          </h1>
          <p className="text-xs text-slate-500 mb-4">December 2026 · Tap an entry to edit or delete</p>

          <div className="space-y-2.5">
            {transactions.map((t) => {
              const isSelected = selectedEntryId === t.id;
              return (
                <div
                  key={t.id}
                  onClick={() => setSelectedEntryId(isSelected ? null : t.id)}
                  className="p-3.5 rounded-2xl bg-white border transition-all cursor-pointer"
                  style={{
                    borderColor: isSelected ? '#5B3DF5' : '#E8E6F2',
                    backgroundColor: isSelected ? '#FAF9FF' : '#FFFFFF'
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold" style={{ color: '#15123A' }}>
                        {t.description}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {t.type === 'expense' ? t.category : t.source} · {formatShortDate(t.date)} · {t.origin}
                      </div>
                    </div>
                    <div
                      className="text-sm font-bold"
                      style={{ color: t.type === 'income' ? '#109D8E' : '#15123A' }}
                    >
                      {t.type === 'income' ? '+' : ''}
                      {formatINR(t.amount)}
                    </div>
                  </div>

                  {isSelected && (
                    <div className="flex gap-2 mt-3 pt-3 border-t border-slate-100">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditEntry(t);
                        }}
                        className="flex-1 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5"
                        style={{ backgroundColor: '#F0EDFF', color: '#5B3DF5', minHeight: '40px' }}
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedEntryId(t.id);
                          setSubScreen('delete_tx');
                        }}
                        className="flex-1 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5"
                        style={{ backgroundColor: '#FFF0ED', color: '#C93B2B', minHeight: '40px' }}
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // Subscreen: Delete Confirmation
    if (subScreen === 'delete_tx') {
      const target = transactions.find((t) => t.id === selectedEntryId);
      if (!target) {
        setSubScreen('entry_list');
        return null;
      }
      return (
        <div className="p-5 pb-8 animate-fadeIn">
          <h1 className="text-xl font-bold mb-2" style={{ color: '#15123A' }}>
            Delete entry
          </h1>
          <p className="text-sm font-semibold mb-4" style={{ color: '#15123A' }}>
            Delete this {target.type}?
          </p>

          <div className="p-4 rounded-2xl mb-4" style={{ backgroundColor: '#F0EDFF' }}>
            <div className="text-sm font-bold" style={{ color: '#15123A' }}>
              {target.description} · {formatINR(target.amount)}
            </div>
            <div className="text-xs text-slate-600 mt-1">
              {target.type === 'expense' ? target.category : target.source} · {formatShortDate(target.date)}
            </div>
          </div>

          <div
            className="p-4 rounded-2xl mb-6"
            style={{ backgroundColor: '#FFF4F1', borderLeft: '4px solid #FF8A75' }}
          >
            <div className="text-xs font-bold mb-1" style={{ color: '#15123A' }}>
              What changes
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Month{target.category ? `, ${target.category} total` : ''} and insights are recalculated immediately.
            </p>
          </div>

          <button
            onClick={handleConfirmDeleteTx}
            className="w-full py-3.5 rounded-xl text-sm font-semibold text-white mb-2.5"
            style={{ backgroundColor: '#E0523C', minHeight: '48px' }}
          >
            Delete {target.type}
          </button>
          <button
            onClick={() => setSubScreen('entry_list')}
            className="w-full py-3 rounded-xl text-sm font-semibold"
            style={{ backgroundColor: '#F0EDFF', color: '#15123A', minHeight: '44px' }}
          >
            Keep {target.type}
          </button>
        </div>
      );
    }

    // Default Home Screen
    const activeGoalsPreview = goals.filter((g) => g.status === 'active').slice(0, 2);
    const recentEntries = transactions.slice(0, 3);

    return (
      <div className="p-5 pb-8 space-y-5 animate-fadeIn">
        {/* Greeting */}
        <div>
          <h1 className="text-xl font-bold" style={{ color: '#15123A' }}>
            Good morning, Asha
          </h1>
          <div className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium" style={{ backgroundColor: '#F0EDFF', color: '#5B3DF5' }}>
            <ShieldCheck className="w-3.5 h-3.5" />
            Manual records · Not a bank balance
          </div>
        </div>

        {/* Deep Navy Hero Card */}
        <div
          className="p-5 rounded-3xl text-white shadow-md relative overflow-hidden"
          style={{ backgroundColor: '#15123A' }}
        >
          <div
            className="absolute -right-8 -top-8 w-28 h-28 rounded-full opacity-15"
            style={{ backgroundColor: '#5B3DF5' }}
          />
          <div className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: '#C5F25A' }}>
            RECORDED IN DECEMBER
          </div>
          <div className="text-3xl font-bold mt-1.5 tracking-tight">{formatINR(recordedNet)}</div>
          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/10 text-xs">
            <div>
              <span className="text-slate-300">Income </span>
              <span className="font-semibold text-white">{formatINR(totalIncome)}</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-white/30" />
            <div>
              <span className="text-slate-300">Spent </span>
              <span className="font-semibold text-white">{formatINR(totalExpenses)}</span>
            </div>
          </div>
        </div>

        {/* Always-Visible Add Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={openAddIncome}
            className="py-3 px-3 rounded-2xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-transform active:scale-[0.98]"
            style={{ backgroundColor: '#F0EDFF', color: '#15123A', minHeight: '48px' }}
          >
            <Plus className="w-4 h-4" style={{ color: '#5B3DF5' }} /> Add Income
          </button>
          <button
            onClick={openAddExpense}
            className="py-3 px-3 rounded-2xl text-xs font-semibold text-white flex items-center justify-center gap-1.5 shadow-sm transition-transform active:scale-[0.98]"
            style={{ backgroundColor: '#5B3DF5', minHeight: '48px' }}
          >
            <Plus className="w-4 h-4" /> Add Expense
          </button>
        </div>

        {/* Goal Snapshot Cards */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-sm font-bold" style={{ color: '#15123A' }}>
              Savings goals
            </h2>
            <button
              onClick={() => handleTabChange('goals')}
              className="text-xs font-semibold flex items-center"
              style={{ color: '#5B3DF5' }}
            >
              See all <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-2.5">
            {activeGoalsPreview.map((g) => {
              const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
              return (
                <button
                  key={g.id}
                  onClick={() => {
                    setSelectedGoalId(g.id);
                    setActiveTab('goals');
                    setSubScreen('goal_detail');
                  }}
                  className="w-full text-left p-4 rounded-2xl bg-white border border-slate-100 shadow-xs hover:border-violet-200 transition-all"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold" style={{ color: '#15123A' }}>
                      {g.name}
                    </span>
                    <span className="text-xs font-semibold" style={{ color: g.color }}>
                      {pct}%
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 mb-2.5">
                    {formatINR(g.saved)} of {formatINR(g.target)}
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, backgroundColor: g.color }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Entries Preview */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-sm font-bold" style={{ color: '#15123A' }}>
              Your entries
            </h2>
            <button
              onClick={() => setSubScreen('entry_list')}
              className="text-xs font-semibold flex items-center"
              style={{ color: '#5B3DF5' }}
            >
              Manage all <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100">
            {recentEntries.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setSelectedEntryId(t.id);
                  setSubScreen('entry_list');
                }}
                className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-slate-50 transition-colors first:rounded-t-2xl last:rounded-b-2xl"
              >
                <div>
                  <div className="text-xs font-semibold" style={{ color: '#15123A' }}>
                    {t.description}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {t.type === 'expense' ? t.category : t.source} · {formatShortDate(t.date)}
                  </div>
                </div>
                <div
                  className="text-xs font-bold"
                  style={{ color: t.type === 'income' ? '#109D8E' : '#15123A' }}
                >
                  {t.type === 'income' ? '+' : ''}
                  {formatINR(t.amount)}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // GOALS TAB
  // ============================================================================
  const renderGoalsTab = () => {
    // Subscreen: Create Goal
    if (subScreen === 'create_goal') {
      return (
        <div className="p-5 pb-8 animate-fadeIn">
          <button
            onClick={() => setSubScreen(null)}
            className="flex items-center gap-1 text-sm font-medium mb-4"
            style={{ color: '#5B3DF5', minHeight: '44px' }}
          >
            <ChevronLeft className="w-4 h-4" /> Back to goals
          </button>
          <h1 className="text-xl font-bold mb-1" style={{ color: '#15123A' }}>
            Create a goal
          </h1>
          <p className="text-xs text-slate-500 mb-5">
            Goals are planning records. MOrbit never moves or reserves your money.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                Goal name *
              </label>
              <input
                type="text"
                placeholder="e.g. Headphones, New bike"
                value={newGoalForm.name}
                onChange={(e) => setNewGoalForm({ ...newGoalForm, name: e.target.value })}
                className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                Target amount (₹) *
              </label>
              <input
                type="number"
                placeholder="15000"
                value={newGoalForm.target}
                onChange={(e) => setNewGoalForm({ ...newGoalForm, target: e.target.value })}
                className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                Target date *
              </label>
              <select
                value={newGoalForm.targetDate}
                onChange={(e) => setNewGoalForm({ ...newGoalForm, targetDate: e.target.value })}
                className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-sm"
              >
                <option value="June 2027">June 2027 (6 months)</option>
                <option value="October 2027">October 2027 (10 months)</option>
                <option value="December 2027">December 2027 (12 months)</option>
                <option value="June 2028">June 2028 (18 months)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                Already saved (optional, ₹)
              </label>
              <input
                type="number"
                placeholder="0"
                value={newGoalForm.saved}
                onChange={(e) => setNewGoalForm({ ...newGoalForm, saved: e.target.value })}
                className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                Manual reference price (optional, ₹)
              </label>
              <input
                type="number"
                placeholder="Entered by you, with date"
                value={newGoalForm.referencePrice}
                onChange={(e) => setNewGoalForm({ ...newGoalForm, referencePrice: e.target.value })}
                className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>

            {newGoalError && (
              <div
                className="p-3 rounded-xl text-xs font-medium"
                style={{ backgroundColor: '#FFF0ED', color: '#B42318', borderLeft: '4px solid #FF8A75' }}
              >
                {newGoalError}
              </div>
            )}

            <button
              onClick={handleCreateGoal}
              className="w-full py-3.5 rounded-xl text-sm font-semibold text-white"
              style={{ backgroundColor: '#15123A', minHeight: '48px' }}
            >
              Create goal
            </button>
          </div>
        </div>
      );
    }

    // Subscreen: Goal Detail
    if (subScreen === 'goal_detail') {
      const goal = goals.find((g) => g.id === selectedGoalId) || goals[0];
      const pct = Math.min(100, Math.round((goal.saved / goal.target) * 100));
      const remaining = Math.max(0, goal.target - goal.saved);
      const isUpdatedLaptop = goal.id === 'goal-laptop' && goal.monthlyPlan === 4000;

      return (
        <div className="p-5 pb-8 animate-fadeIn relative">
          <button
            onClick={() => setSubScreen(null)}
            className="flex items-center gap-1 text-sm font-medium mb-3"
            style={{ color: '#5B3DF5', minHeight: '44px' }}
          >
            <ChevronLeft className="w-4 h-4" /> Your goals
          </button>

          <h1 className="text-xl font-bold mb-4" style={{ color: '#15123A' }}>
            {goal.name} goal
          </h1>

          {/* Deep Navy Goal Card */}
          <div className="p-5 rounded-3xl text-white mb-4" style={{ backgroundColor: '#15123A' }}>
            <div className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: '#C5F25A' }}>
              {goal.name.toUpperCase()} SAVED
            </div>
            <div className="text-3xl font-bold mt-1">{formatINR(goal.saved)}</div>
            <div className="text-xs text-slate-300 mt-1">
              of {formatINR(goal.target)} · {pct}%
            </div>
            <div className="w-full h-2 rounded-full bg-white/15 mt-3 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${pct}%`, backgroundColor: '#C5F25A' }}
              />
            </div>
          </div>

          {/* Stats Cards */}
          <div className="space-y-2.5 mb-5">
            <div className="p-3.5 rounded-2xl bg-white border border-slate-100 flex justify-between items-center">
              <span className="text-xs text-slate-500">Remaining</span>
              <span className="text-sm font-bold" style={{ color: '#15123A' }}>
                {formatINR(remaining)}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-slate-100 flex justify-between items-center">
              <span className="text-xs text-slate-500">Target date</span>
              <span className="text-sm font-bold" style={{ color: '#15123A' }}>
                {goal.targetDate}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-slate-100">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500">
                  {isUpdatedLaptop ? 'Current monthly plan' : 'Required each month'}
                </span>
                <span className="text-sm font-bold" style={{ color: '#5B3DF5' }}>
                  {isUpdatedLaptop
                    ? `${formatINR(goal.monthlyPlan)}/month`
                    : `${formatINR(goal.monthlyPlan)} × ${goal.monthsToTarget}`}
                </span>
              </div>
              {isUpdatedLaptop && (
                <div className="text-[11px] mt-1.5 font-medium" style={{ color: '#109D8E' }}>
                  Projected: {goal.projectedDate} ({laptopScenarioFullMonths} × ₹4,000 + {formatINR(laptopScenarioRemainder)}) · Estimate
                </div>
              )}
            </div>

            {goal.referencePrice && (
              <div className="p-3.5 rounded-2xl" style={{ backgroundColor: '#F0EDFF' }}>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold" style={{ color: '#15123A' }}>
                    Reference price
                  </span>
                  <span className="text-sm font-bold" style={{ color: '#15123A' }}>
                    {formatINR(goal.referencePrice)}
                  </span>
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">{goal.referencePriceNote}</div>
              </div>
            )}
          </div>

          {/* Actions */}
          {goal.status === 'active' ? (
            <div className="space-y-2.5">
              <button
                onClick={() => setShowProgressModal(true)}
                className="w-full py-3.5 rounded-xl text-sm font-semibold text-white"
                style={{ backgroundColor: '#5B3DF5', minHeight: '48px' }}
              >
                Update progress
              </button>
              <button
                onClick={() => handleMarkGoalComplete(goal.id)}
                className="w-full py-3 rounded-xl text-sm font-semibold"
                style={{ backgroundColor: '#F0EDFF', color: '#15123A', minHeight: '44px' }}
              >
                Mark goal complete
              </button>
            </div>
          ) : (
            <button
              onClick={() => handleReopenGoal(goal.id)}
              className="w-full py-3.5 rounded-xl text-sm font-semibold text-white"
              style={{ backgroundColor: '#15123A', minHeight: '48px' }}
            >
              Reopen goal
            </button>
          )}

          {/* Contributions History */}
          <div className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Contributions history
            </h3>
            <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100">
              {goal.contributions.map((c) => (
                <div key={c.id} className="px-4 py-3 flex justify-between items-center">
                  <div>
                    <div className="text-xs font-semibold" style={{ color: '#15123A' }}>
                      {c.note}
                    </div>
                    <div className="text-[11px] text-slate-500">{c.date}</div>
                  </div>
                  <div className="text-xs font-bold" style={{ color: '#109D8E' }}>
                    +{formatINR(c.amount)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Update Progress Modal */}
          {showProgressModal && (
            <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl p-5 w-full max-w-[340px] shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-bold" style={{ color: '#15123A' }}>
                    Add contribution
                  </h3>
                  <button onClick={() => setShowProgressModal(false)} className="p-1 text-slate-400">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-xs text-slate-500 mb-4">
                  Record a manual savings update for {goal.name}.
                </p>
                <div className="space-y-3">
                  <input
                    type="number"
                    placeholder="Amount (₹), e.g. 2000"
                    value={progressAmount}
                    onChange={(e) => setProgressAmount(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-sm font-semibold"
                  />
                  <input
                    type="text"
                    placeholder="Note (optional)"
                    value={progressNote}
                    onChange={(e) => setProgressNote(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-sm"
                  />
                  <button
                    onClick={() => handleAddGoalProgress(goal.id)}
                    className="w-full py-3 rounded-xl text-sm font-semibold text-white"
                    style={{ backgroundColor: '#5B3DF5', minHeight: '44px' }}
                  >
                    Confirm contribution
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }

    // Default Goals List
    const filteredGoals = goals.filter((g) => g.status === goalTabFilter);

    return (
      <div className="p-5 pb-8 animate-fadeIn">
        <h1 className="text-xl font-bold mb-4" style={{ color: '#15123A' }}>
          Your goals
        </h1>

        {/* Segmented Toggle: Active (Milestone Lime pill) · Completed */}
        <div className="inline-flex items-center gap-2 p-1 rounded-full bg-white border border-slate-200 mb-5">
          <button
            onClick={() => setGoalTabFilter('active')}
            className="px-4 py-1.5 rounded-full text-xs font-bold transition-all"
            style={{
              backgroundColor: goalTabFilter === 'active' ? '#C5F25A' : 'transparent',
              color: '#15123A',
              minHeight: '36px'
            }}
          >
            Active ({goals.filter((g) => g.status === 'active').length})
          </button>
          <button
            onClick={() => setGoalTabFilter('completed')}
            className="px-4 py-1.5 rounded-full text-xs font-bold transition-all"
            style={{
              backgroundColor: goalTabFilter === 'completed' ? '#C5F25A' : 'transparent',
              color: '#15123A',
              minHeight: '36px'
            }}
          >
            Completed ({goals.filter((g) => g.status === 'completed').length})
          </button>
        </div>

        {/* Goals Cards */}
        <div className="space-y-3 mb-5">
          {filteredGoals.map((g) => {
            const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
            return (
              <div
                key={g.id}
                onClick={() => {
                  setSelectedGoalId(g.id);
                  setSubScreen('goal_detail');
                }}
                className="p-4 rounded-2xl bg-white border border-slate-100 shadow-xs cursor-pointer hover:border-violet-200 transition-all"
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold" style={{ color: '#15123A' }}>
                      {g.name}
                    </span>
                    {g.status === 'completed' && (
                      <CheckCircle2 className="w-4 h-4" style={{ color: '#109D8E' }} />
                    )}
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>

                <div className="text-xs text-slate-600 mb-2.5">
                  {formatINR(g.saved)} of {formatINR(g.target)} · {pct}%
                </div>

                <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: g.color }}
                  />
                </div>

                {g.status === 'completed' && (
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-semibold" style={{ color: '#109D8E' }}>
                        Completed {g.completedDate || 'Nov 2026'}
                      </div>
                      <div className="text-[11px] text-slate-500">History kept · Contributions viewable</div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleReopenGoal(g.id);
                      }}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold"
                      style={{ backgroundColor: '#F0EDFF', color: '#5B3DF5', minHeight: '36px' }}
                    >
                      Reopen goal
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Deep Navy + Create goal button */}
        <button
          onClick={() => setSubScreen('create_goal')}
          className="w-full py-3.5 rounded-2xl text-sm font-semibold text-white flex items-center justify-center gap-1.5 shadow-sm"
          style={{ backgroundColor: '#15123A', minHeight: '48px' }}
        >
          <Plus className="w-4 h-4" style={{ color: '#C5F25A' }} /> Create goal
        </button>
      </div>
    );
  };

  // ============================================================================
  // INSIGHTS TAB
  // ============================================================================
  const renderInsightsTab = () => {
    const categoriesOrder = ['Food', 'Bills', 'Travel', 'Other'];
    const maxCatAmount = Math.max(...categoriesOrder.map((c) => categoryTotals[c]), 1);

    return (
      <div className="p-5 pb-8 animate-fadeIn">
        <h1 className="text-xl font-bold mb-4" style={{ color: '#15123A' }}>
          Your insights
        </h1>

        {/* Deep Navy Spent Card */}
        <div className="p-5 rounded-3xl text-white mb-5" style={{ backgroundColor: '#15123A' }}>
          <div className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: '#C5F25A' }}>
            1–27 DECEMBER · SPENT
          </div>
          <div className="text-3xl font-bold mt-1">{formatINR(totalExpenses)}</div>
          <div className="text-xs text-slate-300 mt-1">Recorded expenses</div>
        </div>

        {/* Category Breakdown Bars (Interactive Drill-down) */}
        <div className="space-y-4 mb-5">
          {categoriesOrder.map((cat) => {
            const amount = categoryTotals[cat];
            const widthPct = Math.max(8, Math.round((amount / maxCatAmount) * 100));
            const isExpanded = selectedInsightCategory === cat;
            const catEntries = transactions.filter((t) => t.type === 'expense' && t.category === cat);

            return (
              <div key={cat} className="bg-white p-3.5 rounded-2xl border border-slate-100">
                <button
                  onClick={() => setSelectedInsightCategory(isExpanded ? null : cat)}
                  className="w-full text-left"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold" style={{ color: '#15123A' }}>
                      {cat} · {formatINR(amount)}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 flex items-center gap-0.5">
                      {catEntries.length} entries
                      <ChevronRight
                        className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                      />
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${widthPct}%`, backgroundColor: CATEGORY_COLORS[cat] }}
                    />
                  </div>
                </button>

                {/* Drill-down entries */}
                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-slate-100 space-y-2 animate-fadeIn">
                    {catEntries.map((entry) => (
                      <div
                        key={entry.id}
                        className="flex items-center justify-between text-xs py-1.5 px-2 rounded-xl hover:bg-slate-50"
                      >
                        <div>
                          <div className="font-semibold" style={{ color: '#15123A' }}>
                            {entry.description}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {formatShortDate(entry.date)}
                            {entry.note ? ` · ${entry.note}` : ''}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold" style={{ color: '#15123A' }}>
                            {formatINR(entry.amount)}
                          </span>
                          <button
                            onClick={() => openEditEntry(entry)}
                            className="p-1.5 rounded-lg"
                            style={{ backgroundColor: '#F0EDFF', color: '#5B3DF5' }}
                            title="Edit entry"
                          >
                            <Edit3 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Rule-Based Observation Banner (Soft Amber Card) */}
        {foodTriggerActive && (
          <div
            className="p-4 rounded-2xl"
            style={{ backgroundColor: '#FFF7E6', borderLeft: '4px solid #F5C266' }}
          >
            <div className="text-sm font-bold" style={{ color: '#15123A' }}>
              Food is up {formatINR(foodDiff)} ({foodPct}%)
            </div>
            <div className="text-xs text-slate-600 mt-0.5">
              vs 1–27 November ({formatINR(NOV_FOOD_BASELINE)}) · Equal periods compared
            </div>
            <button
              onClick={() => {
                setActiveTab('ai');
                setSubScreen(null);
              }}
              className="mt-3 inline-flex items-center gap-1 text-xs font-bold"
              style={{ color: '#5B3DF5', minHeight: '36px' }}
            >
              Explore in AI tab <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    );
  };

  // ============================================================================
  // AI TAB (Ask MOrbit + Strict Two-Stage Consent State Machine)
  // ============================================================================
  const renderAITab = () => {
    // 1. Check AI Access Permission
    if (!aiAccessEnabled) {
      return (
        <div className="p-5 pb-8 animate-fadeIn">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ backgroundColor: '#F0EDFF' }}>
            <Sparkles className="w-6 h-6" style={{ color: '#5B3DF5' }} />
          </div>
          <h1 className="text-xl font-bold mb-2" style={{ color: '#15123A' }}>
            Let AI use summaries?
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed mb-5">
            Calculated totals and goal progress needed for your question. Not passwords or contact details.
          </p>

          <button
            onClick={() => {
              setAiAccessEnabled(true);
              logConsent('AI access enabled', 'Calculated totals and goal progress summaries', 'Granted');
              showToastMessage('AI access enabled.');
            }}
            className="w-full py-3.5 rounded-xl text-sm font-semibold text-white mb-2.5"
            style={{ backgroundColor: '#5B3DF5', minHeight: '48px' }}
          >
            Enable AI access
          </button>
          <button
            onClick={() => handleTabChange('home')}
            className="w-full py-3 rounded-xl text-sm font-semibold"
            style={{ color: '#5B3DF5', minHeight: '44px' }}
          >
            Not now
          </button>
          <p className="text-[11px] text-slate-500 text-center mt-4">
            Revoke any time in Profile → Privacy &amp; consent
          </p>
        </div>
      );
    }

    // 2. Strict Two-Stage Consent Flow Screens
    // STAGE 1: Consent 1 ("Review expenses?")
    if (consentStage === 'consent1') {
      return (
        <div className="p-5 pb-8 animate-fadeIn">
          <div className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: '#5B3DF5' }}>
            Consent 1 of 2
          </div>
          <h1 className="text-xl font-bold mb-4" style={{ color: '#15123A' }}>
            Review expenses?
          </h1>

          <div className="space-y-3 mb-6">
            <div className="p-4 rounded-2xl" style={{ backgroundColor: '#F0EDFF', borderLeft: '4px solid #5B3DF5' }}>
              <div className="text-xs font-bold" style={{ color: '#15123A' }}>
                What will be reviewed
              </div>
              <div className="text-xs text-slate-700 mt-1">Food expenses, 1–27 Dec 2026</div>
            </div>

            <div className="p-4 rounded-2xl" style={{ backgroundColor: '#EBF8F6', borderLeft: '4px solid #109D8E' }}>
              <div className="text-xs font-bold" style={{ color: '#15123A' }}>
                Why
              </div>
              <div className="text-xs text-slate-700 mt-1">To show entries behind the observation</div>
            </div>

            <div className="p-4 rounded-2xl" style={{ backgroundColor: '#FFF4F1', borderLeft: '4px solid #FF8A75' }}>
              <div className="text-xs font-bold" style={{ color: '#15123A' }}>
                What will not happen
              </div>
              <div className="text-xs text-slate-700 mt-1">No plan change or payment</div>
            </div>
          </div>

          <button
            onClick={handleConsent1Accept}
            className="w-full py-3.5 rounded-xl text-sm font-semibold text-white mb-2.5"
            style={{ backgroundColor: '#5B3DF5', minHeight: '48px' }}
          >
            Yes, review these
          </button>
          <button
            onClick={handleConsent1Decline}
            className="w-full py-3 rounded-xl text-sm font-semibold"
            style={{ color: '#5B3DF5', minHeight: '44px' }}
          >
            No thanks
          </button>
        </div>
      );
    }

    // STAGE 1B: Reviewed Food Entries
    if (consentStage === 'review_entries') {
      return (
        <div className="p-5 pb-8 animate-fadeIn">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold mb-2" style={{ backgroundColor: '#EBF8F6', color: '#109D8E' }}>
            <Check className="w-3.5 h-3.5" /> Consent 1 granted · Read-only review
          </div>
          <h1 className="text-xl font-bold mb-1" style={{ color: '#15123A' }}>
            Food expenses (1–27 Dec)
          </h1>
          <p className="text-xs text-slate-500 mb-4">
            Total: {formatINR(categoryTotals.Food)} across {foodExpenses.length} entries. No changes have been made.
          </p>

          <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100 mb-5">
            {foodExpenses.map((item) => (
              <div key={item.id} className="px-4 py-3 flex justify-between items-center">
                <div>
                  <div className="text-xs font-semibold" style={{ color: '#15123A' }}>
                    {item.description}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {formatShortDate(item.date)}
                    {item.note ? ` · ${item.note}` : ''}
                  </div>
                </div>
                <div className="text-xs font-bold" style={{ color: '#15123A' }}>
                  {formatINR(item.amount)}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setConsentStage('consent2')}
            className="w-full py-3.5 rounded-xl text-sm font-semibold text-white mb-2.5"
            style={{ backgroundColor: '#5B3DF5', minHeight: '48px' }}
          >
            Explore a goal option
          </button>
          <button
            onClick={() => setConsentStage(null)}
            className="w-full py-3 rounded-xl text-sm font-semibold"
            style={{ color: '#5B3DF5', minHeight: '44px' }}
          >
            Done reviewing
          </button>
        </div>
      );
    }

    // STAGE 2: Consent 2 ("Explore an option?")
    if (consentStage === 'consent2') {
      return (
        <div className="p-5 pb-8 animate-fadeIn">
          <div className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: '#5B3DF5' }}>
            Consent 2 of 2 · Separate decision
          </div>
          <h1 className="text-xl font-bold mb-4" style={{ color: '#15123A' }}>
            Explore an option?
          </h1>

          <div className="space-y-3 mb-6">
            <div className="p-4 rounded-2xl" style={{ backgroundColor: '#F0EDFF', borderLeft: '4px solid #5B3DF5' }}>
              <div className="text-xs font-bold" style={{ color: '#15123A' }}>
                What MOrbit will do
              </div>
              <div className="text-xs text-slate-700 mt-1">
                Show one optional laptop-goal scenario and its estimated effect
              </div>
            </div>

            <div className="p-4 rounded-2xl" style={{ backgroundColor: '#FFF4F1', borderLeft: '4px solid #FF8A75' }}>
              <div className="text-xs font-bold" style={{ color: '#15123A' }}>
                What it will not do
              </div>
              <div className="text-xs text-slate-700 mt-1">Edit your goal, move money or pay</div>
            </div>
          </div>

          <button
            onClick={handleConsent2Accept}
            className="w-full py-3.5 rounded-xl text-sm font-semibold text-white mb-2.5"
            style={{ backgroundColor: '#5B3DF5', minHeight: '48px' }}
          >
            Show me the option
          </button>
          <button
            onClick={handleConsent2Decline}
            className="w-full py-3 rounded-xl text-sm font-semibold"
            style={{ color: '#5B3DF5', minHeight: '44px' }}
          >
            No thanks, keep my plan
          </button>
        </div>
      );
    }

    // STAGE 3: Scenario Preview ("Compare options")
    if (consentStage === 'preview') {
      return (
        <div className="p-5 pb-8 animate-fadeIn">
          <div className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: '#109D8E' }}>
            Scenario preview · Changes nothing
          </div>
          <h1 className="text-xl font-bold mb-4" style={{ color: '#15123A' }}>
            Compare options
          </h1>

          <div className="space-y-3 mb-4">
            {/* Current Plan */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Current plan
              </div>
              <div className="text-xl font-bold mt-1" style={{ color: '#15123A' }}>
                ₹3,500/month
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                Target: Dec 2027 (12 contributions)
              </div>
            </div>

            {/* Optional Scenario */}
            <div
              className="p-4 rounded-2xl text-white"
              style={{ backgroundColor: '#15123A' }}
            >
              <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: '#C5F25A' }}>
                Optional scenario
              </div>
              <div className="text-xl font-bold mt-1">₹4,000/month</div>
              <div className="text-xs text-slate-300 mt-0.5">
                Projected: Nov 2027 ({laptopScenarioFullMonths} × ₹4,000 + final {formatINR(laptopScenarioRemainder)} = {laptopScenarioTotalContribs} contributions)
              </div>
            </div>

            {/* Difference Callout */}
            <div className="p-3.5 rounded-2xl" style={{ backgroundColor: '#F0EDFF' }}>
              <div className="text-xs font-bold" style={{ color: '#5B3DF5' }}>
                Difference: +₹500 a month, one month earlier
              </div>
              <div className="text-[11px] text-slate-600 mt-0.5">
                Estimate, not a guarantee. A preview changes nothing.
              </div>
            </div>
          </div>

          <button
            onClick={() => setConsentStage('confirm')}
            className="w-full py-3.5 rounded-xl text-sm font-semibold text-white mb-2.5"
            style={{ backgroundColor: '#5B3DF5', minHeight: '48px' }}
          >
            Continue
          </button>
          <button
            onClick={handleKeepCurrentPlanFromPreview}
            className="w-full py-3 rounded-xl text-sm font-semibold"
            style={{ color: '#5B3DF5', minHeight: '44px' }}
          >
            Keep current plan
          </button>
        </div>
      );
    }

    // STAGE 4: Final Confirmation ("Confirm plan update")
    if (consentStage === 'confirm') {
      return (
        <div className="p-5 pb-8 animate-fadeIn">
          <div className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: '#5B3DF5' }}>
            Final confirmation
          </div>
          <h1 className="text-xl font-bold mb-4" style={{ color: '#15123A' }}>
            Confirm plan update
          </h1>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3 mb-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">Monthly amount</span>
              <span className="font-bold" style={{ color: '#15123A' }}>
                ₹3,500 → ₹4,000
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">Projected completion</span>
              <span className="font-bold" style={{ color: '#109D8E' }}>
                November 2027
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">Target date</span>
              <span className="font-semibold text-slate-700">December 2027 (unchanged)</span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl mb-5 text-xs text-slate-600" style={{ backgroundColor: '#F0EDFF' }}>
            &ldquo;Update my plan&rdquo; changes MOrbit&apos;s planning setting only. No money is moved or reserved.
          </div>

          <button
            onClick={handleConfirmPlanUpdate}
            className="w-full py-3.5 rounded-xl text-sm font-semibold text-white mb-2.5"
            style={{ backgroundColor: '#15123A', minHeight: '48px' }}
          >
            Update my plan
          </button>
          <button
            onClick={() => setConsentStage('preview')}
            className="w-full py-3 rounded-xl text-sm font-semibold"
            style={{ color: '#5B3DF5', minHeight: '44px' }}
          >
            Go back
          </button>
        </div>
      );
    }

    // STAGE 5: Updated Success
    if (consentStage === 'updated') {
      return (
        <div className="p-5 pb-8 text-center animate-fadeIn">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: '#EBF8F6' }}
          >
            <CheckCircle2 className="w-8 h-8" style={{ color: '#109D8E' }} />
          </div>
          <h1 className="text-xl font-bold mb-2" style={{ color: '#15123A' }}>
            Laptop plan updated
          </h1>
          <p className="text-xs text-slate-600 leading-relaxed mb-6">
            Your planning amount is now ₹4,000/month (projected November 2027). Your target date remains December 2027.
          </p>
          <button
            onClick={() => {
              setConsentStage(null);
              setSelectedGoalId('goal-laptop');
              setActiveTab('goals');
              setSubScreen('goal_detail');
            }}
            className="w-full py-3.5 rounded-xl text-sm font-semibold text-white mb-2.5"
            style={{ backgroundColor: '#5B3DF5', minHeight: '48px' }}
          >
            View Laptop goal
          </button>
          <button
            onClick={() => setConsentStage(null)}
            className="w-full py-3 rounded-xl text-sm font-semibold"
            style={{ color: '#5B3DF5', minHeight: '44px' }}
          >
            Back to Ask MOrbit
          </button>
        </div>
      );
    }

    // Default AI Tab: Ask MOrbit Chat + Suggestion Card
    return (
      <div className="p-5 pb-6 flex flex-col h-full animate-fadeIn">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 className="text-xl font-bold" style={{ color: '#15123A' }}>
              Ask MOrbit
            </h1>
            <p className="text-[11px] text-slate-500">Grounded in your recorded figures</p>
          </div>
          <span
            className="px-2.5 py-1 rounded-full text-[10px] font-bold"
            style={{ backgroundColor: '#C5F25A', color: '#15123A' }}
          >
            Consent-led
          </span>
        </div>

        {/* AI Suggestion Card ("A thought for your goal") */}
        {foodTriggerActive && !suggestionRested && (
          <div
            className="p-4 rounded-2xl mb-4 border"
            style={{ backgroundColor: '#FFFFFF', borderColor: '#E3DEFF' }}
          >
            <div className="flex items-center gap-1.5 text-xs font-bold mb-2" style={{ color: '#5B3DF5' }}>
              <Sparkles className="w-3.5 h-3.5" /> A thought for your goal
            </div>
            <div className="space-y-2 text-xs">
              <div>
                <span className="font-bold" style={{ color: '#15123A' }}>What we noticed: </span>
                <span className="text-slate-600">
                  Food: {formatINR(categoryTotals.Food)}, up {formatINR(foodDiff)} ({foodPct}%) from{' '}
                  {formatINR(NOV_FOOD_BASELINE)} in the same days of November.
                </span>
              </div>
              <div>
                <span className="font-bold" style={{ color: '#15123A' }}>What you could explore: </span>
                <span className="text-slate-600">
                  Review Food entries. You decide if anything is adjustable.
                </span>
              </div>
              <div>
                <span className="font-bold" style={{ color: '#15123A' }}>How it may help: </span>
                <span className="text-slate-600">
                  An amount you choose could support your laptop goal. No guarantee.
                </span>
              </div>
            </div>

            <div className="flex gap-2 mt-3.5">
              <button
                onClick={() => setConsentStage('consent1')}
                className="flex-1 py-2.5 px-2 rounded-xl text-xs font-semibold text-white"
                style={{ backgroundColor: '#5B3DF5', minHeight: '42px' }}
              >
                Explore this suggestion
              </button>
              <button
                onClick={() => {
                  setSuggestionRested(true);
                  logConsent('Suggestion rested', 'Food observation rested for 30 days', 'Declined');
                }}
                className="flex-1 py-2.5 px-2 rounded-xl text-xs font-semibold"
                style={{ backgroundColor: '#F0EDFF', color: '#15123A', minHeight: '42px' }}
              >
                Keep my current plan
              </button>
            </div>
          </div>
        )}

        {suggestionRested && (
          <div className="p-3 rounded-xl mb-4 flex items-center justify-between text-[11px]" style={{ backgroundColor: '#F0EDFF', color: '#15123A' }}>
            <span>Suggestion rested for 30 days.</span>
            <button
              onClick={() => setSuggestionRested(false)}
              className="font-bold underline"
              style={{ color: '#5B3DF5' }}
            >
              Restore for demo
            </button>
          </div>
        )}

        {/* Chat Messages */}
        <div className="space-y-3 mb-4 flex-1">
          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className="max-w-[88%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed"
                style={{
                  backgroundColor: msg.sender === 'user' ? '#5B3DF5' : '#FFFFFF',
                  color: msg.sender === 'user' ? '#FFFFFF' : '#15123A',
                  border: msg.sender === 'user' ? 'none' : '1px solid #E8E6F2'
                }}
              >
                {msg.text}
              </div>

              {msg.nextStepAction === 'review_expenses' && (
                <button
                  onClick={() => setConsentStage('consent1')}
                  className="mt-2 px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs"
                  style={{ backgroundColor: '#C5F25A', color: '#15123A', minHeight: '38px' }}
                >
                  Possible next step: Review recent expenses? <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Quick-ask Suggestion Pills */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {[
            'How is my laptop goal?',
            'How much did I spend this month?',
            'Should I invest in stocks?'
          ].map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleAskAI(prompt)}
              className="px-3 py-1.5 rounded-full text-[11px] font-medium border transition-colors hover:bg-violet-50"
              style={{ borderColor: '#D6CEFF', color: '#5B3DF5', backgroundColor: '#FFFFFF' }}
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAskAI();
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            placeholder="Ask about your records or goals..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:ring-2"
            style={{ '--tw-ring-color': '#5B3DF5', minHeight: '44px' }}
          />
          <button
            type="submit"
            className="px-3.5 rounded-xl text-white flex items-center justify-center"
            style={{ backgroundColor: '#5B3DF5', minWidth: '44px', minHeight: '44px' }}
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    );
  };

  // ============================================================================
  // PROFILE TAB
  // ============================================================================
  const renderProfileTab = () => {
    // Subscreen: Consent History
    if (subScreen === 'consent_history') {
      return (
        <div className="p-5 pb-8 animate-fadeIn">
          <button
            onClick={() => setSubScreen(null)}
            className="flex items-center gap-1 text-sm font-medium mb-3"
            style={{ color: '#5B3DF5', minHeight: '44px' }}
          >
            <ChevronLeft className="w-4 h-4" /> Profile
          </button>
          <h1 className="text-xl font-bold mb-1" style={{ color: '#15123A' }}>
            Consent history
          </h1>
          <p className="text-xs text-slate-500 mb-4">
            Every permission and plan confirmation is recorded here.
          </p>

          <div className="space-y-2.5">
            {consentHistory.map((item) => (
              <div key={item.id} className="p-3.5 rounded-2xl bg-white border border-slate-100">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold" style={{ color: '#15123A' }}>
                    {item.action}
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0"
                    style={{
                      backgroundColor:
                        item.status === 'Declined' ? '#FFF0ED' : '#EBF8F6',
                      color: item.status === 'Declined' ? '#C93B2B' : '#109D8E'
                    }}
                  >
                    {item.status}
                  </span>
                </div>
                <div className="text-[11px] text-slate-600 mt-1">{item.detail}</div>
                <div className="text-[10px] text-slate-400 mt-1">{item.timestamp}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Subscreen: Reset Password
    if (subScreen === 'reset_password') {
      return (
        <div className="p-5 pb-8 animate-fadeIn">
          <button
            onClick={() => {
              setSubScreen(null);
              setResetStep(1);
            }}
            className="flex items-center gap-1 text-sm font-medium mb-3"
            style={{ color: '#5B3DF5', minHeight: '44px' }}
          >
            <ChevronLeft className="w-4 h-4" /> Profile
          </button>
          <h1 className="text-xl font-bold mb-2" style={{ color: '#15123A' }}>
            Reset password
          </h1>

          {resetStep === 1 && (
            <div className="space-y-4">
              <p className="text-xs text-slate-600">
                Enter your e-mail or Indian mobile number to receive a recovery code.
              </p>
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                  E-mail or mobile
                </label>
                <input
                  type="text"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-sm"
                />
              </div>
              <button
                onClick={() => setResetStep(2)}
                className="w-full py-3.5 rounded-xl text-sm font-semibold text-white"
                style={{ backgroundColor: '#5B3DF5', minHeight: '48px' }}
              >
                Send recovery code
              </button>
            </div>
          )}

          {resetStep === 2 && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-2xl text-xs" style={{ backgroundColor: '#F0EDFF', color: '#15123A' }}>
                If an account exists, a code has been sent.
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                  One-time code
                </label>
                <input
                  type="text"
                  placeholder="Enter 6-digit code"
                  value={resetCode}
                  onChange={(e) => setResetCode(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                  New password
                </label>
                <input
                  type="password"
                  placeholder="At least 8 characters"
                  value={resetNewPw}
                  onChange={(e) => setResetNewPw(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-sm"
                />
              </div>
              <button
                onClick={() => setResetStep(3)}
                disabled={!resetCode.trim() || resetNewPw.length < 4}
                className="w-full py-3.5 rounded-xl text-sm font-semibold text-white disabled:opacity-40"
                style={{ backgroundColor: '#5B3DF5', minHeight: '48px' }}
              >
                Verify code and set password
              </button>
            </div>
          )}

          {resetStep === 3 && (
            <div className="p-4 rounded-2xl text-center space-y-3" style={{ backgroundColor: '#EBF8F6' }}>
              <CheckCircle2 className="w-8 h-8 mx-auto" style={{ color: '#109D8E' }} />
              <div className="text-sm font-bold" style={{ color: '#15123A' }}>
                Password updated (simulation)
              </div>
              <button
                onClick={() => {
                  setSubScreen(null);
                  setResetStep(1);
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white"
                style={{ backgroundColor: '#15123A' }}
              >
                Done
              </button>
            </div>
          )}
        </div>
      );
    }

    // Subscreen: Delete Account
    if (subScreen === 'delete_account') {
      return (
        <div className="p-5 pb-8 animate-fadeIn">
          <button
            onClick={() => setSubScreen(null)}
            className="flex items-center gap-1 text-sm font-medium mb-3"
            style={{ color: '#5B3DF5', minHeight: '44px' }}
          >
            <ChevronLeft className="w-4 h-4" /> Profile
          </button>
          <h1 className="text-xl font-bold mb-2" style={{ color: '#15123A' }}>
            Delete account?
          </h1>

          {accountDeleted ? (
            <div className="p-4 rounded-2xl space-y-3" style={{ backgroundColor: '#FFF4F1' }}>
              <div className="text-sm font-bold" style={{ color: '#C93B2B' }}>
                Account deletion requested (demo simulation)
              </div>
              <p className="text-xs text-slate-600">
                In production, all records, goals and settings are removed subject to stated legal retention.
              </p>
              <button
                onClick={() => {
                  setAccountDeleted(false);
                  setDeleteCode('');
                  setDeleteConfirmed(false);
                  setSubScreen(null);
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white"
                style={{ backgroundColor: '#15123A' }}
              >
                Return to demo
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div
                className="p-4 rounded-2xl text-xs text-slate-700 leading-relaxed"
                style={{ backgroundColor: '#FFF4F1', borderLeft: '4px solid #FF8A75' }}
              >
                Records, goals and settings are removed permanently, subject to stated legal retention.
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: '#15123A' }}>
                  Verify it is you · One-time code
                </label>
                <input
                  type="text"
                  placeholder="Enter demo code (e.g. 123456)"
                  value={deleteCode}
                  onChange={(e) => setDeleteCode(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-sm"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={deleteConfirmed}
                  onChange={(e) => setDeleteConfirmed(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#5B3DF5]"
                />
                <span style={{ color: '#15123A' }}>I understand this is permanent</span>
              </label>

              <button
                onClick={() => setAccountDeleted(true)}
                disabled={!deleteCode.trim() || !deleteConfirmed}
                className="w-full py-3.5 rounded-xl text-sm font-semibold text-white disabled:opacity-40"
                style={{ backgroundColor: '#E0523C', minHeight: '48px' }}
              >
                Delete my account
              </button>
              <button
                onClick={() => setSubScreen(null)}
                className="w-full py-3 rounded-xl text-sm font-semibold"
                style={{ backgroundColor: '#F0EDFF', color: '#15123A', minHeight: '44px' }}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      );
    }

    // Default Profile Screen
    return (
      <div className="p-5 pb-8 space-y-5 animate-fadeIn">
        <h1 className="text-xl font-bold" style={{ color: '#15123A' }}>
          Profile
        </h1>

        {/* Asha Profile Card */}
        <div className="p-4 rounded-2xl text-white flex items-center gap-3.5" style={{ backgroundColor: '#15123A' }}>
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shrink-0"
            style={{ backgroundColor: '#C5F25A', color: '#15123A' }}
          >
            A
          </div>
          <div>
            <div className="text-base font-bold">Asha</div>
            <div className="text-xs text-slate-300">First-time earner · Manual-first</div>
          </div>
        </div>

        {/* Privacy & Consent */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
            Privacy &amp; consent
          </h2>
          <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100">
            {/* AI Access Toggle */}
            <div className="p-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold" style={{ color: '#15123A' }}>
                  AI access
                </div>
                <div className="text-[11px] text-slate-500">
                  Let AI use calculated summaries
                </div>
              </div>
              <button
                role="switch"
                aria-checked={aiAccessEnabled}
                onClick={() => {
                  const next = !aiAccessEnabled;
                  setAiAccessEnabled(next);
                  logConsent(
                    next ? 'AI access enabled' : 'AI access revoked',
                    next
                      ? 'Calculated totals and goal progress summaries'
                      : 'Blocked AI access to personal records',
                    next ? 'Granted' : 'Declined'
                  );
                  showToastMessage(next ? 'AI access enabled.' : 'AI access revoked.');
                }}
                className="w-12 h-7 rounded-full p-1 transition-colors shrink-0 flex items-center"
                style={{ backgroundColor: aiAccessEnabled ? '#5B3DF5' : '#CBD5E1' }}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    aiAccessEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Consent History */}
            <button
              onClick={() => setSubScreen('consent_history')}
              className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors rounded-b-2xl"
            >
              <div className="flex items-center gap-3">
                <History className="w-4 h-4" style={{ color: '#5B3DF5' }} />
                <div>
                  <div className="text-sm font-semibold" style={{ color: '#15123A' }}>
                    Consent history
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {consentHistory.length} recorded permission events
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Connections */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
            Connections
          </h2>
          <div className="p-4 rounded-2xl bg-white border border-slate-100 flex items-center justify-between opacity-75">
            <div className="flex items-center gap-3">
              <Lock className="w-4 h-4 text-slate-400" />
              <div>
                <div className="text-sm font-semibold" style={{ color: '#15123A' }}>
                  Bank &amp; Account Aggregator
                </div>
                <div className="text-[11px] text-slate-500">
                  Unavailable · Planned for later phase
                </div>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-500">
              Locked
            </span>
          </div>
        </div>

        {/* Account Controls */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
            Account controls
          </h2>
          <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100">
            <button
              onClick={() => setSubScreen('reset_password')}
              className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 rounded-t-2xl"
            >
              <div className="flex items-center gap-3">
                <KeyRound className="w-4 h-4" style={{ color: '#5B3DF5' }} />
                <span className="text-sm font-semibold" style={{ color: '#15123A' }}>
                  Reset password
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => setSubScreen('delete_account')}
              className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 rounded-b-2xl"
            >
              <div className="flex items-center gap-3">
                <UserX className="w-4 h-4" style={{ color: '#E0523C' }} />
                <span className="text-sm font-semibold" style={{ color: '#E0523C' }}>
                  Delete account
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // PMX HACKATHON DEMO GUIDE SIDEBAR
  // ============================================================================
  const demoChecklist = [
    { key: 'step1', label: '1. Add a Food expense and confirm it' },
    { key: 'step2', label: '2. Observe Home & Insights totals update live' },
    { key: 'step3', label: '3. Ask AI: "How is my laptop goal?"' },
    { key: 'step4', label: '4. Give Consent 1, then separately Consent 2' },
    { key: 'step5', label: '5. Compare ₹3,500 vs ₹4,000/month and confirm or keep plan' }
  ];

  const completedDemoCount = Object.values(demoSteps).filter(Boolean).length;

  const renderDemoGuideContent = () => (
    <div className="space-y-5">
      <div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold mb-2" style={{ backgroundColor: '#C5F25A', color: '#15123A' }}>
          PMX Hackathon · v2.0
        </div>
        <h2 className="text-lg font-bold" style={{ color: '#15123A' }}>
          Judge Demo Guide
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Interactive prototype · {completedDemoCount}/5 steps completed
        </p>
      </div>

      {/* Checklist */}
      <div className="space-y-2.5">
        {demoChecklist.map((item) => {
          const done = demoSteps[item.key];
          return (
            <div
              key={item.key}
              className="p-3 rounded-2xl border flex items-start gap-2.5 transition-all"
              style={{
                backgroundColor: done ? '#EBF8F6' : '#FFFFFF',
                borderColor: done ? '#109D8E' : '#E8E6F2'
              }}
            >
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                style={{
                  backgroundColor: done ? '#109D8E' : '#F0EDFF',
                  color: done ? '#FFFFFF' : '#5B3DF5'
                }}
              >
                {done ? <Check className="w-3 h-3" /> : <span className="w-1.5 h-1.5 rounded-full bg-current" />}
              </div>
              <span
                className={`text-xs leading-snug ${done ? 'font-semibold line-through opacity-80' : 'font-medium'}`}
                style={{ color: '#15123A' }}
              >
                {item.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Reset Demo Button */}
      <button
        onClick={handleResetDemo}
        className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-colors hover:bg-slate-50"
        style={{ borderColor: '#D6CEFF', color: '#5B3DF5', backgroundColor: '#FFFFFF', minHeight: '42px' }}
      >
        <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
      </button>

      {/* MOrbit Principles Quick Reference */}
      <div className="p-4 rounded-2xl" style={{ backgroundColor: '#F0EDFF' }}>
        <div className="text-xs font-bold mb-2 flex items-center gap-1.5" style={{ color: '#15123A' }}>
          <BookOpen className="w-3.5 h-3.5" style={{ color: '#5B3DF5' }} /> MOrbit Principles
        </div>
        <ul className="space-y-1.5 text-[11px] text-slate-700 leading-relaxed">
          <li><strong>Manual first:</strong> Works fully without bank access.</li>
          <li><strong>Reliable figures:</strong> App code calculates; AI only explains.</li>
          <li><strong>Separate consent:</strong> Review records ≠ explore adjustments.</li>
          <li><strong>User control:</strong> No silent plan changes or payments.</li>
          <li><strong>Neutral tone:</strong> Never judgemental; &ldquo;No&rdquo; carries no penalty.</li>
        </ul>
      </div>
    </div>
  );

  // ============================================================================
  // MAIN LAYOUT (Phone Frame + Desktop Sidebar)
  // ============================================================================
  const navTabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'insights', label: 'Insights', icon: BarChart3 },
    { id: 'ai', label: 'AI', icon: Sparkles },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <div
      className="min-h-screen w-full flex flex-col lg:flex-row items-center justify-center gap-8 p-2 sm:p-6"
      style={{
        backgroundColor: '#F3F2FA',
        fontFamily: "'Poppins', sans-serif"
      }}
    >
      {/* Load Poppins Google Font & Micro-animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        /* Custom subtle scrollbar inside phone */
        .phone-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .phone-scroll::-webkit-scrollbar-thumb {
          background-color: rgba(21, 18, 58, 0.15);
          border-radius: 9999px;
        }
      `}</style>

      {/* Mobile Top Toggle for Demo Guide */}
      <div className="w-full max-w-[390px] flex lg:hidden items-center justify-between px-1">
        <MOrbitLogo compact />
        <button
          onClick={() => setShowMobileGuide(!showMobileGuide)}
          className="px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-xs"
          style={{ backgroundColor: '#15123A', color: '#C5F25A' }}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Demo Guide ({completedDemoCount}/5)
        </button>
      </div>

      {/* Mobile Collapsible Demo Guide Drawer */}
      {showMobileGuide && (
        <div className="w-full max-w-[390px] lg:hidden bg-white p-5 rounded-3xl shadow-md border border-slate-200 animate-fadeIn">
          {renderDemoGuideContent()}
        </div>
      )}

      {/* ==================================================================== */}
      {/* MOBILE PHONE FRAME (390 × 844px aspect ratio)                        */}
      {/* ==================================================================== */}
      <div
        className="w-full max-w-[390px] h-[820px] sm:h-[844px] bg-[#F8F8FC] rounded-[42px] shadow-2xl border-[8px] border-[#15123A] flex flex-col overflow-hidden relative shrink-0"
      >
        {/* Status Bar */}
        <div className="px-6 pt-3 pb-2 bg-white flex items-center justify-between text-[11px] font-semibold select-none shrink-0" style={{ color: '#15123A' }}>
          <span>9:41</span>
          <div className="w-20 h-4 bg-[#15123A] rounded-full" />
          <div className="flex items-center gap-1.5">
            <span>5G</span>
            <div className="w-5 h-2.5 border border-[#15123A] rounded-xs p-[1px] flex items-center">
              <div className="w-full h-full bg-[#15123A] rounded-[1px]" />
            </div>
          </div>
        </div>

        {/* App Header */}
        <div className="px-5 py-2.5 bg-white border-b border-slate-100 flex items-center justify-between shrink-0">
          <MOrbitLogo compact />
          <span className="text-[11px] font-medium text-slate-400">Dec 2026</span>
        </div>

        {/* Scrollable Screen Body */}
        <main className="flex-1 overflow-y-auto phone-scroll relative">
          {activeTab === 'home' && renderHomeTab()}
          {activeTab === 'goals' && renderGoalsTab()}
          {activeTab === 'insights' && renderInsightsTab()}
          {activeTab === 'ai' && renderAITab()}
          {activeTab === 'profile' && renderProfileTab()}
        </main>

        {/* Toast Banner inside Phone */}
        {toast && (
          <div className="absolute bottom-20 left-4 right-4 z-40 animate-fadeIn">
            <div
              className="px-4 py-3 rounded-2xl shadow-lg flex items-center justify-between gap-2 text-xs font-medium"
              style={{ backgroundColor: '#15123A', color: '#FFFFFF' }}
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: '#C5F25A' }} />
                <span>{toast.message}</span>
              </div>
              {toast.actionLabel && (
                <button
                  onClick={() => {
                    toast.onAction?.();
                    setToast(null);
                  }}
                  className="font-bold underline shrink-0"
                  style={{ color: '#C5F25A' }}
                >
                  {toast.actionLabel}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Fixed 5-Tab Bottom Navigation Bar */}
        <nav
          className="bg-white border-t border-slate-200 px-2 py-2 grid grid-cols-5 shrink-0"
          aria-label="Primary navigation"
        >
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className="flex flex-col items-center justify-center gap-1 py-1 rounded-xl transition-colors"
                style={{
                  minHeight: '48px',
                  color: isActive ? '#5B3DF5' : '#64748B'
                }}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 1.8} />
                <span className={`text-[10px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* ==================================================================== */}
      {/* DESKTOP PMX HACKATHON DEMO GUIDE SIDEBAR                             */}
      {/* ==================================================================== */}
      <aside className="hidden lg:block w-[330px] bg-white p-6 rounded-3xl shadow-lg border border-slate-200/80 shrink-0">
        {renderDemoGuideContent()}
      </aside>
    </div>
  );
}