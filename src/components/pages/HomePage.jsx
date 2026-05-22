import { useState, useEffect } from 'react';
import HeroSection from '../../views/homeViews/HeroSection';
import SearchFilter from '../../views/homeViews/SearchFilter';
import CampaignGrid from '../../views/homeViews/CampaignGrid';
import OutputBox from '../../views/homeViews/OutputBox';
import { initialCampaigns } from '../../data/campaignData';
import {
    searchByTitle,
    filterByLocation,
    filterByGoalRange,
    filterByFundingStatus,
    sortCampaigns,
    getTopRated,
    getRecentlyAdded,
    getTotalCollected,
    getTotalGoal,
    areAllFunded,
    isAnyFunded
} from '../../utils/filterUtils';
import { formatCurrency, containsText, buildLabel } from '../../utils/stringUtils';
import { collection, doc, setDoc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";

const HomePage = () => {
    // State
    const [campaigns, setCampaigns] = useState([]);
    const [filteredCampaigns, setFilteredCampaigns] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('all');
    const [systemMessage, setSystemMessage] = useState('');
    const [loading, setLoading] = useState(true);

    // ── Firestore Real-Time Sync & Auto-Seeding ──────────────────────────
    useEffect(() => {
        let active = true;
        const campaignsRef = collection(db, "campaigns");
        
        const unsubscribe = onSnapshot(campaignsRef, async (snapshot) => {
            if (!active) return;
            
            if (snapshot.empty) {
                console.log("No campaigns found. Seeding initialCampaigns to Firestore from Homepage...");
                setLoading(true);
                try {
                    // Seed deterministic IDs to avoid race-condition duplicates
                    for (const c of initialCampaigns) {
                        await setDoc(doc(db, "campaigns", String(c.id)), {
                            title: c.title,
                            location: c.location,
                            category: c.category,
                            goal: Number(c.goal),
                            collected: Number(c.collected),
                            rating: Number(c.rating),
                            description: c.description,
                            dateAdded: c.dateAdded,
                            createdBy: "system",
                            ownerName: "System"
                        });
                    }
                } catch (error) {
                    console.error("Error seeding initial campaigns:", error);
                }
            } else {
                const list = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setCampaigns(list);
                setLoading(false);
            }
        });

        return () => {
            active = false;
            unsubscribe();
        };
    }, []);

    // Apply Filter & Search whenever they change
    useEffect(() => {
        if (loading) return;
        
        let result = [...campaigns];

        // 1. Apply Filter
        switch (activeFilter) {
            case 'multan': result = filterByLocation(result, 'multan'); break;
            case 'lahore': result = filterByLocation(result, 'lahore'); break;
            case 'karachi': result = filterByLocation(result, 'karachi'); break;
            case 'high': result = filterByGoalRange(result, 'high'); break;
            case 'low': result = filterByGoalRange(result, 'low'); break;
            case 'funded': result = filterByFundingStatus(result, 'funded'); break;
            case 'half': result = filterByFundingStatus(result, 'half'); break;
            case 'sort_goal': result = sortCampaigns(result, 'goal', 'asc'); break;
            case 'top_rated': result = getTopRated(result, campaigns.length); break;
            case 'recent': result = getRecentlyAdded(result, campaigns.length); break;
            default: break; // 'all'
        }

        // 2. Apply Search
        if (searchQuery.trim()) {
            result = searchByTitle(result, searchQuery);
        }

        setFilteredCampaigns(result);
    }, [searchQuery, activeFilter, campaigns, loading]);

    // System Button Handlers
    const handleTotalFunds = () => {
        const total = getTotalCollected(campaigns);
        const totalGoal = getTotalGoal(campaigns);
        console.log("Total Funds Triggered:", total);
        setSystemMessage({
            type: 'success',
            icon: '💰',
            title: 'Funding Overview',
            content: (
                <div>
                    <p className="font-bold text-green-700 dark:text-green-400">Total Funds Collected: Rs {formatCurrency(total)}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Out of Rs {formatCurrency(totalGoal)} total goal</p>
                </div>
            )
        });
    };

    const handleFindCampaign = () => {
        const q = searchQuery.trim();
        let found;
        if (q) {
            found = campaigns.find(c => containsText(c.title, q));
        } else {
            found = campaigns.find(c => c.id === 1 || c.id === "1");
        }

        if (found) {
            setSystemMessage({
                type: 'info',
                icon: '🔍',
                title: 'Campaign Found',
                content: (
                    <div>
                        <p className="font-bold text-green-700 dark:text-green-400">Found: {found.title}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{buildLabel('Location', found.location)} | {buildLabel('Goal', 'Rs ' + formatCurrency(found.goal))}</p>
                    </div>
                )
            });
        } else {
            setSystemMessage({ type: 'error', icon: '❌', title: 'Not Found', content: <p className="text-red-500">No matching campaign found.</p> });
        }
    };

    const handleCheckStatus = () => {
        const allFunded = areAllFunded(campaigns);
        const anyFunded = isAnyFunded(campaigns);
        setSystemMessage({
            type: 'info',
            icon: '📊',
            title: 'Funding Status Check',
            content: (
                <div>
                    <p className="font-bold text-gray-800 dark:text-white">Is everything funded?</p>
                    <p className={`text-sm ${allFunded ? 'text-green-600' : 'text-red-500'}`}>All fully funded: {allFunded ? '✅ Yes' : '❌ No'}</p>
                    <p className={`text-sm ${anyFunded ? 'text-green-600' : 'text-red-500'}`}>At least one funded: {anyFunded ? '✅ Yes' : '❌ No'}</p>
                </div>
            )
        });
    };

    return (
        <>
            <HeroSection />
            <SearchFilter 
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
                onTotalFunds={handleTotalFunds}
                onFindCampaign={handleFindCampaign}
                onCheckStatus={handleCheckStatus}
            />
            {loading ? (
                <div className="py-24 text-center space-y-4 bg-gray-50 dark:bg-gray-950">
                    <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="text-gray-500 dark:text-gray-400 font-medium animate-pulse">Syncing Active Campaigns...</p>
                </div>
            ) : (
                <CampaignGrid campaigns={filteredCampaigns} />
            )}
            <OutputBox message={systemMessage} />
        </>
    );
};

export default HomePage;
