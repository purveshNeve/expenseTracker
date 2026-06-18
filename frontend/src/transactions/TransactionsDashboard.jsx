import { useEffect, useState } from "react";
import axios from "axios";
import "tailwindcss";

const categories = ["Financial", "Income", "OtherIncome"];
const account = ["wallet", "bank", "credit", "cash"];
function TransactionsDashboard() {
    const [showIncomeForm, setShowIncomeForm] = useState(false);
    const [showExpenseForm, setShowExpenseForm] = useState(false);
    const [showCategoryOptions, setShowCategoryOptions] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [inputValue , setInputValue] = useState("");
    const [showAccount , setShowAccountForm] = useState(false);
    const [selectedAccount , setSelectedAccount] = useState("");
    const [selectDate , setSelectedDate] = useState(false);
    const [selectedDate, setSelectedDateValue] = useState("");
    const [selectedUserOptions , setSelectedUserOptions] = useState(false);
    const [selectedUser , setSelectedUser] = useState("");
    const [notes, setNotes] = useState("");
    const [savedTransactions, setSavedTransactions] = useState([]);
    const [users, setUsers] = useState([]);

    useEffect(() => {
        axios.get("/api/users")
            .then((response) => setUsers(response.data))
            .catch((error) => console.error("Failed to fetch users", error));
    }, []);

    const handleSaveTransaction = () => {
        const newTransaction = {
            category: selectedCategory || "Uncategorized",
            amount: inputValue || "0",
            account: selectedAccount || "Not selected",
            date: selectedDate || "No date selected",
            user: selectedUser || "No user selected",
            notes: notes || "No notes added",
        };

        setSavedTransactions((prev) => [newTransaction, ...prev]);
        setShowIncomeForm(false);
        setSelectedCategory("");
        setInputValue("");
        setSelectedAccount("");
        setSelectedDateValue("");
        setSelectedUser("");
        setNotes("");
    };

    return (
        <>
            <div className="flex gap-3">
                <button onClick={() => setShowIncomeForm(true)}>+</button>
                <button onClick={() => setShowExpenseForm(true)}>-</button>
            </div>

            {showIncomeForm && (
                <div className="mt-4 rounded border p-4">
                    <h1>New Income</h1>
                    <div className="mainBlock space-y-3">
                        <div className="category relative">
                            <input
                                type="text"
                                value={selectedCategory}
                                placeholder="Select Category"
                                onFocus={() => setShowCategoryOptions(true)}
                                onClick={() => setShowCategoryOptions(true)}
                                onBlur={() => setTimeout(() => setShowCategoryOptions(false), 150)}
                                readOnly
                                className="w-full border p-2"
                            />
                            {showCategoryOptions && (
                                <ul className="absolute z-10 mt-1 w-full rounded border bg-white shadow">
                                    {categories.map((item) => (
                                        <li
                                            key={item}
                                            onMouseDown={() => {
                                                setSelectedCategory(item);
                                                setShowCategoryOptions(false);
                                            }}
                                            className="cursor-pointer px-3 py-2 hover:bg-gray-100"
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        <div className="Value">
                            <input type="text" placeholder="Input Value" value={inputValue} onChange={(e) => setInputValue(e.target.value)}/>
                            <h3>Total : {inputValue}</h3>
                        </div>
                        </div>

                        <div className="Account relative">

                        <input
                            type="text" 
                            value={selectedAccount}
                            placeholder="Select Account"
                            onFocus={() => setShowAccountForm(true)}
                            onClick={() => setShowAccountForm(true)}
                            onBlur={() => setTimeout(() => setShowAccountForm(false), 150)}
                            readOnly
                            className="w-full border p-2"
                        />

                        {showAccount && (
                            <ul className="absolute z-10 mt-1 w-full rounded border bg-white shadow">
                                {account.map((item) => (
                                    <li
                                        key={item}
                                        onMouseDown={() => {
                                        setSelectedAccount(item);
                                        setShowAccountForm(false);
                                    }}
                                    className="cursor-pointer px-3 py-2 hover:bg-gray-100"
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            )
                        }
                        </div>

                        <div className="date relative">
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDateValue(e.target.value)}
                                onFocus={() => setSelectedDate(true)}
                                onClick={() => setSelectedDate(true)}
                                onBlur={() => setTimeout(() => setSelectedDate(false), 150)}
                                className="w-full border p-2"
                            />
                            {selectDate && (
                                <div className="mt-1 rounded border bg-white p-2 text-sm text-gray-500">
                                    Pick a date from the calendar above.
                                </div>
                            )}
                        </div>

                        <div className="From relative">
                            <input
                                type="text"
                                value={selectedUser}
                                placeholder="Select User"
                                onFocus={() => setSelectedUserOptions(true)}
                                onClick={() => setSelectedUserOptions(true)}
                                onBlur={() => setTimeout(() => setSelectedUserOptions(false), 150)}
                                readOnly
                                className="w-full border p-2"
                            />
                            {selectedUserOptions && (
                                <ul className="absolute z-10 mt-1 w-full rounded border bg-white shadow">
                                    {users.length === 0 ? (
                                        <li className="px-3 py-2 text-gray-500">No users found</li>
                                    ) : (
                                        users.map((user) => (
                                            <li
                                                key={user._id}
                                                onMouseDown={() => {
                                                    setSelectedUser(user.fullName || user.username);
                                                    setSelectedUserOptions(false);
                                                }}
                                                className="cursor-pointer px-3 py-2 hover:bg-gray-100"
                                            >
                                                {user.fullName || user.username} ({user.email})
                                            </li>
                                        ))
                                    )}
                                </ul>
                            )}
                        </div>
                        <div className="Notes">
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Add notes"
                                className="w-full border p-2"
                            />
                        </div>
                    </div>
                    <button onClick={() => setShowIncomeForm(false)}>CANCEL</button>
                    <button onClick={handleSaveTransaction}>SAVE</button>
                </div>
            )}
            {showExpenseForm && (
                <div className="mt-4 rounded border p-4">
                    <h1>New Expense</h1>
                    <div className="mainBlock space-y-3">
                        <div className="category relative">
                            <input
                                type="text"
                                value={selectedCategory}
                                placeholder="Select Category"
                                onFocus={() => setShowCategoryOptions(true)}
                                onClick={() => setShowCategoryOptions(true)}
                                onBlur={() => setTimeout(() => setShowCategoryOptions(false), 150)}
                                readOnly
                                className="w-full border p-2"
                            />
                            {showCategoryOptions && (
                                <ul className="absolute z-10 mt-1 w-full rounded border bg-white shadow">
                                    {categories.map((item) => (
                                        <li
                                            key={item}
                                            onMouseDown={() => {
                                                setSelectedCategory(item);
                                                setShowCategoryOptions(false);
                                            }}
                                            className="cursor-pointer px-3 py-2 hover:bg-gray-100"
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        <div className="Value">
                            <input type="text" placeholder="Input Value" value={inputValue} onChange={(e) => setInputValue(e.target.value)}/>
                            <h3>Total : {inputValue}</h3>
                        </div>
                        </div>

                        <div className="Account relative">

                        <input
                            type="text" 
                            value={selectedAccount}
                            placeholder="Select Account"
                            onFocus={() => setShowAccountForm(true)}
                            onClick={() => setShowAccountForm(true)}
                            onBlur={() => setTimeout(() => setShowAccountForm(false), 150)}
                            readOnly
                            className="w-full border p-2"
                        />

                        {showAccount && (
                            <ul className="absolute z-10 mt-1 w-full rounded border bg-white shadow">
                                {account.map((item) => (
                                    <li
                                        key={item}
                                        onMouseDown={() => {
                                        setSelectedAccount(item);
                                        setShowAccountForm(false);
                                    }}
                                    className="cursor-pointer px-3 py-2 hover:bg-gray-100"
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            )
                        }
                        </div>

                        <div className="date relative">
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDateValue(e.target.value)}
                                onFocus={() => setSelectedDate(true)}
                                onClick={() => setSelectedDate(true)}
                                onBlur={() => setTimeout(() => setSelectedDate(false), 150)}
                                className="w-full border p-2"
                            />
                            {selectDate && (
                                <div className="mt-1 rounded border bg-white p-2 text-sm text-gray-500">
                                    Pick a date from the calendar above.
                                </div>
                            )}
                        </div>

                        <div className="From relative">
                            <input
                                type="text"
                                value={selectedUser}
                                placeholder="Select User"
                                onFocus={() => setSelectedUserOptions(true)}
                                onClick={() => setSelectedUserOptions(true)}
                                onBlur={() => setTimeout(() => setSelectedUserOptions(false), 150)}
                                readOnly
                                className="w-full border p-2"
                            />
                            {selectedUserOptions && (
                                <ul className="absolute z-10 mt-1 w-full rounded border bg-white shadow">
                                    {users.length === 0 ? (
                                        <li className="px-3 py-2 text-gray-500">No users found</li>
                                    ) : (
                                        users.map((user) => (
                                            <li
                                                key={user._id}
                                                onMouseDown={() => {
                                                    setSelectedUser(user.fullName || user.username);
                                                    setSelectedUserOptions(false);
                                                }}
                                                className="cursor-pointer px-3 py-2 hover:bg-gray-100"
                                            >
                                                {user.fullName || user.username} ({user.email})
                                            </li>
                                        ))
                                    )}
                                </ul>
                            )}
                        </div>
                        <div className="Notes">
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Add notes"
                                className="w-full border p-2"
                            />
                        </div>
                    </div>
                    <button onClick={() => setShowIncomeForm(false)}>CANCEL</button>
                    <button onClick={handleSaveTransaction}>SAVE</button>
                </div>
            )}
            {savedTransactions.length > 0 && (
                <div className="mt-6 rounded border p-4">
                    <h2 className="mb-3 text-lg font-semibold">Saved Transactions</h2>
                    <div className="space-y-3">
                        {savedTransactions.map((item, index) => (
                            <div key={index} className="rounded border bg-gray-50 p-3">
                                <p><strong>Category:</strong> {item.category}</p>
                                <p><strong>Amount:</strong> {item.amount}</p>
                                <p><strong>Account:</strong> {item.account}</p>
                                <p><strong>Date:</strong> {item.date}</p>
                                <p><strong>User:</strong> {item.user}</p>
                                <p><strong>Notes:</strong> {item.notes}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
}

export default TransactionsDashboard;