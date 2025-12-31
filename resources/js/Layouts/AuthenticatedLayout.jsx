// import ApplicationLogo from '@/Components/ApplicationLogo';
// import Dropdown from '@/Components/Dropdown';
// import NavLink from '@/Components/NavLink';
// import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
// import { Link, usePage } from '@inertiajs/react';
// import { useState } from 'react';

// export default function AuthenticatedLayout({header, children, ...props }) {
//     const { auth, url } = usePage().props;
//     const user = auth?.user;

//     // Safe current path with fallback - get the full URL path
//     const currentPath = window.location.pathname;
//     const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

//     // Helper function to check if a route is active
//     const isActive = (href, patterns) => {
//         if (!currentPath) return false;

//         // If patterns array is provided, check each pattern
//         if (patterns) {
//             return patterns.some(pattern => currentPath.includes(pattern));
//         }

//         // If href is provided, check if current path matches href
//         if (href) {
//             const routePath = new URL(href, window.location.origin).pathname;
//             return currentPath === routePath || currentPath.startsWith(routePath + '/');
//         }

//         return false;
//     };

//     // Navigation items based on user type
//     const getNavItems = () => {
//         if (auth?.user?.email === 'support@zaaxzoo.com') {
//             return [
//                 {
//                     name: 'Categories',
//                     href: route('categories.index'),
//                     active: isActive(null, ['categories'])
//                 },
//                 {
//                     name: 'Products',
//                     href: route('products.index'),
//                     active: isActive(null, ['products'])
//                 },
//             ];
//         }

//         return [
//             {
//                 name: 'Home',
//                 href: route('home'),
//                 active: currentPath === '/' || currentPath === '/home' || currentPath === ''
//             },
//             {
//                 name: 'About Us',
//                 href: route('about'),
//                 active: isActive(null, ['about'])
//             },
//             {
//                 name: 'Products',
//                 href: route('products-page'),
//                 active: isActive(null, ['products'])
//             },
//             {
//                 name: 'Process Map',
//                 href: route('factorytour'),
//                 active: isActive(null, ['factory-tour'])
//             },
//             {
//                 name: 'Quality Control',
//                 href: route('qualitycontrol'),
//                 active: isActive(null, ['quality', 'qualitycontrol'])
//             },
//             {
//                 name: 'Request A Quote',
//                 href: route('requestquote'),
//                 active: isActive(null, ['quote', 'requestquote'])
//             },
//         ];
//     };

//     const navItems = getNavItems();

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-white to-gray-50">
//             {/* Blue Theme Navigation with Purple Accents */}
//             <nav className="bg-white border-b border-gray-200 shadow-lg py-4">
//                 <div className="mx-auto max-w-7xl px-4 sm:px-4 lg:px-6">
//                     <div className="flex h-20 justify-between">
//                         {/* Logo and Brand */}
//                         <div className="flex items-center">
//                             <div className="flex  items-center">
//                                 <ApplicationLogo className="block h-18 w-auto text-white" />
//                             </div>

//                             {/* Desktop Navigation */}
//                             <div className="hidden lg:flex lg:items-center lg:space-x-1 lg:ml-16">
//                                 {navItems.map((item) => (
//                                     <NavLink
//                                         key={item.name}
//                                         href={item.href}
//                                         className={`relative px-6 py-3 font-semibold transition-all duration-300 rounded-xl
//                                             ${item.active
//                                                 ? 'text-[#6366F1] bg-indigo-50 border border-indigo-100'
//                                                 : 'text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50'
//                                             }`}
//                                     >
//                                         <span className="relative z-10 flex items-center">
//                                             {item.name}
//                                             {item.active && (
//                                                 <span className="ml-2 w-2 h-2 bg-[#6366F1] rounded-full animate-pulse"></span>
//                                             )}
//                                         </span>
//                                     </NavLink>
//                                 ))}
//                             </div>
//                         </div>

//                         {/* User Actions */}
//                         <div className="flex items-center space-x-4">

//                             {/* User Dropdown */}
//                             <div className="flex items-center">
//                                 {!auth?.user ? (
//                                     // Not logged in - Show elegant user dropdown
//                                     <Dropdown>
//                                         <Dropdown.Trigger>
//                                             <button className="flex items-center space-x-3 p-3 text-gray-600 hover:text-[#6366F1] hover:bg-indigo-50 rounded-xl transition-all duration-300 group border border-transparent hover:border-indigo-200">
//                                                 <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center shadow-lg group-hover:from-indigo-50 group-hover:to-indigo-100 transition-all duration-300">
//                                                     <svg className="w-5 h-5 text-gray-500 group-hover:text-[#6366F1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//                                                     </svg>
//                                                 </div>
//                                                 <svg className="w-4 h-4 text-gray-400 transform group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                                                 </svg>
//                                             </button>
//                                         </Dropdown.Trigger>

//                                         <Dropdown.Content className="bg-white border border-gray-200 shadow-2xl rounded-2xl mt-3 py-3 min-w-[220px] right-0">
//                                             <Dropdown.Link
//                                                 href={route('login')}
//                                                 className="px-4 py-3 text-sm text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 transition-all duration-300 group flex items-center"
//                                             >
//                                                 <div className="w-6 h-6 bg-indigo-100 rounded flex items-center justify-center mr-3 group-hover:bg-[#6366F1] transition-colors">
//                                                     <svg className="w-4 h-4 text-[#6366F1] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
//                                                     </svg>
//                                                 </div>
//                                                 <div>
//                                                     <div className="font-semibold">Sign In</div>
//                                                     <div className="text-xs text-gray-500">Access your account</div>
//                                                 </div>
//                                             </Dropdown.Link>
//                                             <Dropdown.Link
//                                                 href={route('register')}
//                                                 className="px-4 py-3 text-sm text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 transition-all duration-300 group flex items-center"
//                                             >
//                                                 <div className="w-6 h-6 bg-indigo-100 rounded flex items-center justify-center mr-3 group-hover:bg-[#6366F1] transition-colors">
//                                                     <svg className="w-4 h-4 text-[#6366F1] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
//                                                     </svg>
//                                                 </div>
//                                                 <div>
//                                                     <div className="font-semibold">Create Account</div>
//                                                     <div className="text-xs text-gray-500">Join us today</div>
//                                                 </div>
//                                             </Dropdown.Link>
//                                         </Dropdown.Content>
//                                     </Dropdown>
//                                 ) : auth.user.email === 'admin@gmail.com' ? (
//                                     // Admin user
//                                     <Dropdown>
//                                         <Dropdown.Trigger>
//                                             <button className="flex items-center space-x-3 p-3 text-gray-600 hover:text-[#6366F1] hover:bg-indigo-50 rounded-xl transition-all duration-300 group border border-transparent hover:border-indigo-200">
//                                                 <div className="w-10 h-10 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-full flex items-center justify-center shadow-lg group-hover:from-[#4F46E5] group-hover:to-[#7C3AED] transition-all duration-300">
//                                                     <span className="text-white font-black text-sm">A</span>
//                                                 </div>
//                                                 <svg className="w-4 h-4 text-gray-400 transform group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                                                 </svg>
//                                             </button>
//                                         </Dropdown.Trigger>

//                                         <Dropdown.Content className="bg-white border border-gray-200 shadow-2xl rounded-2xl mt-3 py-3 min-w-[240px] right-0">
//                                             {/* Logout */}
//                                             <div className="border-t border-gray-100 pt-2">
//                                                 <Dropdown.Link
//                                                     href={route('logout')}
//                                                     method="post"
//                                                     as="button"
//                                                     className="px-4 py-3 text-sm text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 transition-all duration-300 group flex items-center"
//                                                 >
//                                                     <div className="w-6 h-6 bg-indigo-100 rounded flex items-center justify-center mr-3 group-hover:bg-[#6366F1] transition-colors">
//                                                         <svg className="w-3 h-3 text-[#6366F1] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
//                                                         </svg>
//                                                     </div>
//                                                     Sign Out
//                                                 </Dropdown.Link>
//                                             </div>
//                                         </Dropdown.Content>
//                                     </Dropdown>
//                                 ) : (
//                                     // Regular user
//                                     <Dropdown>
//                                         <Dropdown.Trigger>
//                                             <button className="flex items-center space-x-3 p-3 text-gray-600 hover:text-[#6366F1] hover:bg-indigo-50 rounded-xl transition-all duration-300 group border border-transparent hover:border-indigo-200">
//                                                 <div className="w-10 h-10 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-full flex items-center justify-center shadow-lg group-hover:from-[#4F46E5] group-hover:to-[#7C3AED] transition-all duration-300">
//                                                     <span className="text-white font-black text-sm">
//                                                         {user?.name?.charAt(0)?.toUpperCase() || 'U'}
//                                                     </span>
//                                                 </div>
//                                                 <svg className="w-4 h-4 text-gray-400 transform group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                                                 </svg>
//                                             </button>
//                                         </Dropdown.Trigger>

//                                         <Dropdown.Content className="bg-white border border-gray-200 shadow-2xl rounded-2xl mt-3 py-3 min-w-[240px] right-0">
//                                             <div className="py-2">
//                                                 <Dropdown.Link
//                                                     href={route('profile.edit')}
//                                                     className="px-4 py-3 text-sm text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 transition-all duration-300 group flex items-center"
//                                                 >
//                                                     <div className="w-6 h-6 bg-indigo-100 rounded flex items-center justify-center mr-3 group-hover:bg-[#6366F1] transition-colors">
//                                                         <svg className="w-3 h-3 text-[#6366F1] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//                                                         </svg>
//                                                     </div>
//                                                     My Profile
//                                                 </Dropdown.Link>
//                                             </div>

//                                             {/* Logout */}
//                                             <div className="border-t border-gray-100 pt-2">
//                                                 <Dropdown.Link
//                                                     href={route('logout')}
//                                                     method="post"
//                                                     as="button"
//                                                     className="px-4 py-3 text-sm text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 transition-all duration-300 group flex items-center"
//                                                 >
//                                                     <div className="w-6 h-6 bg-indigo-100 rounded flex items-center justify-center mr-3 group-hover:bg-[#6366F1] transition-colors">
//                                                         <svg className="w-3 h-3 text-[#6366F1] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
//                                                         </svg>
//                                                     </div>
//                                                     Sign Out
//                                                 </Dropdown.Link>
//                                             </div>
//                                         </Dropdown.Content>
//                                     </Dropdown>
//                                 )}
//                             </div>

//                             {/* Mobile menu button */}
//                             <div className="lg:hidden">
//                                 <button
//                                     onClick={() => setShowingNavigationDropdown(!showingNavigationDropdown)}
//                                     className="inline-flex items-center justify-center rounded-xl p-3 text-gray-500 hover:text-[#6366F1] hover:bg-indigo-50 transition duration-300 border border-gray-300 hover:border-indigo-200"
//                                 >
//                                     <svg
//                                         className="h-6 w-6"
//                                         stroke="currentColor"
//                                         fill="none"
//                                         viewBox="0 0 24 24"
//                                     >
//                                         <path
//                                             className={!showingNavigationDropdown ? 'inline-flex' : 'hidden'}
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             strokeWidth="2"
//                                             d="M4 6h16M4 12h16M4 18h16"
//                                         />
//                                         <path
//                                             className={showingNavigationDropdown ? 'inline-flex' : 'hidden'}
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             strokeWidth="2"
//                                             d="M6 18L18 6M6 6l12 12"
//                                         />
//                                     </svg>
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Mobile Navigation */}
//                 <div className={`lg:hidden ${showingNavigationDropdown ? 'block' : 'hidden'} border-t border-gray-200 bg-white shadow-lg`}>
//                     <div className="px-4 pt-4 pb-6 space-y-2">
//                         {navItems.map((item) => (
//                             <ResponsiveNavLink
//                                 key={item.name}
//                                 href={item.href}
//                                 active={item.active}
//                                 className="block px-4 py-3 text-base font-semibold text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 rounded-xl transition-all duration-300 border border-transparent hover:border-indigo-200"
//                             >
//                                 <div className="flex items-center justify-between">
//                                     <span>{item.name}</span>
//                                     {item.active && (
//                                         <span className="w-2 h-2 bg-[#6366F1] rounded-full animate-pulse"></span>
//                                     )}
//                                 </div>
//                             </ResponsiveNavLink>
//                         ))}
//                     </div>

//                     {/* Mobile User Section */}
//                     <div className="pt-6 pb-4 border-t border-gray-200">
//                         {!auth?.user ? (
//                             <div className="px-4 space-y-3">
//                                 <ResponsiveNavLink
//                                     href={route('login')}
//                                     className="w-full text-center bg-[#6366F1] text-white hover:bg-[#4F46E5] px-6 py-3 rounded-xl font-bold transition-all duration-300 border border-[#6366F1] hover:border-[#4F46E5]"
//                                 >
//                                     Sign In
//                                 </ResponsiveNavLink>
//                                 <ResponsiveNavLink
//                                     href={route('register')}
//                                     className="w-full text-center border border-gray-300 text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:border-indigo-200"
//                                 >
//                                     Create Account
//                                 </ResponsiveNavLink>
//                             </div>
//                         ) : (
//                             <>
//                                 <div className="px-4 py-4 border-b border-gray-200">
//                                     <div className="flex items-center space-x-3">
//                                         <div className="w-10 h-10 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-full flex items-center justify-center">
//                                             <span className="text-white font-black text-sm">
//                                                 {auth.user.email === 'admin@gmail.com' ? 'A' : user?.name?.charAt(0)?.toUpperCase() || 'U'}
//                                             </span>
//                                         </div>
//                                         <div>
//                                             <div className="text-lg font-bold text-gray-900">{user?.name}</div>
//                                             <div className="text-sm text-gray-500">{user?.email}</div>
//                                         </div>
//                                     </div>
//                                 </div>
//                                 <div className="mt-3 space-y-2 px-4">
//                                     <ResponsiveNavLink 
//                                         href={route('profile.edit')} 
//                                         className="block px-4 py-3 text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 rounded-xl transition-all duration-300"
//                                     >
//                                         Profile Settings
//                                     </ResponsiveNavLink>
//                                     <ResponsiveNavLink
//                                         method="post"
//                                         href={route('logout')}
//                                         as="button"
//                                         className="w-full text-left px-4 py-3 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-300"
//                                     >
//                                         Sign Out
//                                     </ResponsiveNavLink>
//                                 </div>
//                             </>
//                         )}
//                     </div>
//                 </div>
//             </nav>

//             {/* Page Header */}
//             {header && (
//                 <header className="bg-gradient-to-r from-white to-gray-50 border-b border-gray-200 shadow-sm">
//                     <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
//                         <h1 className="text-4xl font-black text-gray-900">
//                             {header}
//                         </h1>
//                     </div>
//                 </header>
//             )}

//             {/* Main Content */}
//             <main className="bg-gradient-to-br from-white to-gray-50">
//                 {children}
//             </main>
//         </div>
//     );
// }



import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage, router } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';

export default function AuthenticatedLayout({ header, children, ...props }) {
    const { auth, url } = usePage().props;
    const user = auth?.user;

    // Search state
    const [searchQuery, setSearchQuery] = useState('');
    const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const searchRef = useRef(null);

    // Safe current path with fallback - get the full URL path
    const currentPath = window.location.pathname;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    // Close search suggestions when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowSearchSuggestions(false);
                setIsSearchFocused(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Helper function to check if a route is active
    const isActive = (href, patterns) => {
        if (!currentPath) return false;

        // If patterns array is provided, check each pattern
        if (patterns) {
            return patterns.some(pattern => currentPath.includes(pattern));
        }

        // If href is provided, check if current path matches href
        if (href) {
            const routePath = new URL(href, window.location.origin).pathname;
            return currentPath === routePath || currentPath.startsWith(routePath + '/');
        }

        return false;
    };

    // Handle search submission
    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            // Redirect to products page with search query
            router.get('/products-page', { search: searchQuery });
            setShowSearchSuggestions(false);
            setIsSearchFocused(false);
        }
    };

    // Handle search input change
    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    // Clear search
    const clearSearch = () => {
        setSearchQuery('');
        setShowSearchSuggestions(false);
    };

    // Navigation items based on user type
    const getNavItems = () => {
        if (auth?.user?.email === 'support@zaaxzoo.com') {
            return [
                {
                    name: 'Categories',
                    href: route('categories.index'),
                    active: isActive(null, ['categories'])
                },
                {
                    name: 'Products',
                    href: route('products.index'),
                    active: isActive(null, ['products'])
                },
            ];
        }

        return [
            {
                name: 'Home',
                href: route('home'),
                active: currentPath === '/' || currentPath === '/home' || currentPath === ''
            },
            {
                name: 'About Us',
                href: route('about'),
                active: isActive(null, ['about'])
            },
            {
                name: 'Products',
                href: route('products-page'),
                active: isActive(null, ['products'])
            },
            {
                name: 'Process Map',
                href: route('factorytour'),
                active: isActive(null, ['factory-tour'])
            },
            {
                name: 'Quality Control',
                href: route('qualitycontrol'),
                active: isActive(null, ['quality', 'qualitycontrol'])
            },
            {
                name: 'Request A Quote',
                href: route('requestquote'),
                active: isActive(null, ['quote', 'requestquote'])
            },
        ];
    };

    const navItems = getNavItems();

    return (
        <div className="min-h-screen bg-gradient-to-br from-white to-gray-50">
            {/* Blue Theme Navigation with Purple Accents */}
            <nav className="bg-white border-b border-gray-200 shadow-lg">
                {/* Top Row - Search Bar and Contact Info */}
                <div className="bg-white py-3 px-4 border-b border-gray-200 shadow-sm">
                    <div className="mx-auto max-w-7xl px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        {/* Contact Info */}
                        <div className="flex items-center justify-center md:justify-start space-x-6">
                            <div className="flex items-center space-x-2 text-gray-700">
                                <svg className="h-4 w-4 text-[#6366F1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span className="text-sm font-medium">716-214-5927</span>
                            </div>
                            <div  className="hidden lg:flex items-center space-x-2 text-gray-700 hover:text-[#6366F1] transition-colors">
                                <svg className="h-4 w-4 text-[#6366F1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <Link href={route('requestquote')} className="text-sm font-medium">support@zaaxzoo.com</Link>
                            </div>
                        </div>

                        {/* Search Bar - Full Width on Mobile, Auto Width on Desktop */}
                        <div className="relative w-full md:w-auto md:max-w-md lg:max-w-lg" ref={searchRef}>
                            <form onSubmit={handleSearchSubmit} className="relative">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={handleSearchChange}
                                    onFocus={() => {
                                        setIsSearchFocused(true);
                                        setShowSearchSuggestions(true);
                                    }}
                                    placeholder="Search products.."
                                    className="w-full pl-10 pr-12 py-2.5 rounded-lg border-2 border-[#6366F1]/30 bg-white text-gray-900 placeholder-gray-500 focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1] focus:ring-opacity-30 transition-all duration-300 shadow-sm"
                                    aria-label="Search products"
                                />
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-[#6366F1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={clearSearch}
                                        className="absolute inset-y-0 right-0 pr-10 flex items-center"
                                        aria-label="Clear search"
                                    >
                                        <svg className="h-5 w-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                )}
                                <button
                                    type="submit"
                                    className="absolute right-0 top-0 h-full bg-[#6366F1] text-white px-4 rounded-r-lg hover:bg-[#4F46E5] transition-colors font-semibold shadow-sm"
                                    aria-label="Search"
                                >
                                    Search
                                </button>
                            </form>

                            {/* Search Suggestions */}
                            {showSearchSuggestions && searchQuery && (
                                <div className="absolute z-50 w-full mt-1 bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                                        <span className="text-sm font-semibold text-gray-700">
                                            Press Enter or click Search for "{searchQuery}"
                                        </span>
                                    </div>
                                    <div className="p-2">
                                        <div className="text-xs text-gray-500 px-2 py-1">
                                            Search across all products, brands, and categories
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Main Navigation Row */}
                <div className="py-4">
                    <div className="mx-auto max-w-7xl px-4 sm:px-4 lg:px-6">
                        <div className="flex h-16 justify-between items-center">
                            {/* Logo and Brand */}
                            <div className="flex items-center">
                                <div className="flex items-center">
                                    <ApplicationLogo className="block h-14 w-auto text-white" />
                                </div>

                                {/* Desktop Navigation */}
                                <div className="hidden lg:flex lg:items-center lg:space-x-1 lg:ml-12">
                                    {navItems.map((item) => (
                                        <NavLink
                                            key={item.name}
                                            href={item.href}
                                            className={`relative px-5 py-2.5 font-semibold transition-all duration-300 rounded-lg
                                                ${item.active
                                                    ? 'text-[#6366F1] bg-indigo-50 border border-indigo-100'
                                                    : 'text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50'
                                                }`}
                                        >
                                            <span className="relative z-10 flex items-center">
                                                {item.name}
                                                {item.active && (
                                                    <span className="ml-2 w-2 h-2 bg-[#6366F1] rounded-full animate-pulse"></span>
                                                )}
                                            </span>
                                        </NavLink>
                                    ))}
                                </div>
                            </div>

                            {/* User Actions */}
                            <div className="flex items-center space-x-4">
                                {/* User Dropdown */}
                                <div className="flex items-center">
                                    {!auth?.user ? (
                                        // Not logged in - Show elegant user dropdown
                                        <Dropdown>
                                            <Dropdown.Trigger>
                                                <button className="flex items-center space-x-3 p-3 text-gray-600 hover:text-[#6366F1] hover:bg-indigo-50 rounded-xl transition-all duration-300 group border border-transparent hover:border-indigo-200">
                                                    <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center shadow-lg group-hover:from-indigo-50 group-hover:to-indigo-100 transition-all duration-300">
                                                        <svg className="w-5 h-5 text-gray-500 group-hover:text-[#6366F1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                        </svg>
                                                    </div>
                                                    <svg className="w-4 h-4 text-gray-400 transform group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </button>
                                            </Dropdown.Trigger>

                                            <Dropdown.Content className="bg-white border border-gray-200 shadow-2xl rounded-2xl mt-3 py-3 min-w-[220px] right-0">
                                                <Dropdown.Link
                                                    href={route('login')}
                                                    className="px-4 py-3 text-sm text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 transition-all duration-300 group flex items-center"
                                                >
                                                    <div className="w-6 h-6 bg-indigo-100 rounded flex items-center justify-center mr-3 group-hover:bg-[#6366F1] transition-colors">
                                                        <svg className="w-4 h-4 text-[#6366F1] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                                                        </svg>
                                                    </div>
                                                    <div>
                                                        <div className="font-semibold">Sign In</div>
                                                        <div className="text-xs text-gray-500">Access your account</div>
                                                    </div>
                                                </Dropdown.Link>
                                                <Dropdown.Link
                                                    href={route('register')}
                                                    className="px-4 py-3 text-sm text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 transition-all duration-300 group flex items-center"
                                                >
                                                    <div className="w-6 h-6 bg-indigo-100 rounded flex items-center justify-center mr-3 group-hover:bg-[#6366F1] transition-colors">
                                                        <svg className="w-4 h-4 text-[#6366F1] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                                                        </svg>
                                                    </div>
                                                    <div>
                                                        <div className="font-semibold">Create Account</div>
                                                        <div className="text-xs text-gray-500">Join us today</div>
                                                    </div>
                                                </Dropdown.Link>
                                            </Dropdown.Content>
                                        </Dropdown>
                                    ) : auth.user.email === 'admin@gmail.com' ? (
                                        // Admin user
                                        <Dropdown>
                                            <Dropdown.Trigger>
                                                <button className="flex items-center space-x-3 p-3 text-gray-600 hover:text-[#6366F1] hover:bg-indigo-50 rounded-xl transition-all duration-300 group border border-transparent hover:border-indigo-200">
                                                    <div className="w-10 h-10 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-full flex items-center justify-center shadow-lg group-hover:from-[#4F46E5] group-hover:to-[#7C3AED] transition-all duration-300">
                                                        <span className="text-white font-black text-sm">A</span>
                                                    </div>
                                                    <svg className="w-4 h-4 text-gray-400 transform group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </button>
                                            </Dropdown.Trigger>

                                            <Dropdown.Content className="bg-white border border-gray-200 shadow-2xl rounded-2xl mt-3 py-3 min-w-[240px] right-0">
                                                {/* Logout */}
                                                <div className="border-t border-gray-100 pt-2">
                                                    <Dropdown.Link
                                                        href={route('logout')}
                                                        method="post"
                                                        as="button"
                                                        className="px-4 py-3 text-sm text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 transition-all duration-300 group flex items-center"
                                                    >
                                                        <div className="w-6 h-6 bg-indigo-100 rounded flex items-center justify-center mr-3 group-hover:bg-[#6366F1] transition-colors">
                                                            <svg className="w-3 h-3 text-[#6366F1] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                            </svg>
                                                        </div>
                                                        Sign Out
                                                    </Dropdown.Link>
                                                </div>
                                            </Dropdown.Content>
                                        </Dropdown>
                                    ) : (
                                        // Regular user
                                        <Dropdown>
                                            <Dropdown.Trigger>
                                                <button className="flex items-center space-x-3 p-3 text-gray-600 hover:text-[#6366F1] hover:bg-indigo-50 rounded-xl transition-all duration-300 group border border-transparent hover:border-indigo-200">
                                                    <div className="w-10 h-10 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-full flex items-center justify-center shadow-lg group-hover:from-[#4F46E5] group-hover:to-[#7C3AED] transition-all duration-300">
                                                        <span className="text-white font-black text-sm">
                                                            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                                                        </span>
                                                    </div>
                                                    <svg className="w-4 h-4 text-gray-400 transform group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </button>
                                            </Dropdown.Trigger>

                                            <Dropdown.Content className="bg-white border border-gray-200 shadow-2xl rounded-2xl mt-3 py-3 min-w-[240px] right-0">
                                                <div className="py-2">
                                                    <Dropdown.Link
                                                        href={route('profile.edit')}
                                                        className="px-4 py-3 text-sm text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 transition-all duration-300 group flex items-center"
                                                    >
                                                        <div className="w-6 h-6 bg-indigo-100 rounded flex items-center justify-center mr-3 group-hover:bg-[#6366F1] transition-colors">
                                                            <svg className="w-3 h-3 text-[#6366F1] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                            </svg>
                                                        </div>
                                                        My Profile
                                                    </Dropdown.Link>
                                                </div>

                                                {/* Logout */}
                                                <div className="border-t border-gray-100 pt-2">
                                                    <Dropdown.Link
                                                        href={route('logout')}
                                                        method="post"
                                                        as="button"
                                                        className="px-4 py-3 text-sm text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 transition-all duration-300 group flex items-center"
                                                    >
                                                        <div className="w-6 h-6 bg-indigo-100 rounded flex items-center justify-center mr-3 group-hover:bg-[#6366F1] transition-colors">
                                                            <svg className="w-3 h-3 text-[#6366F1] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                            </svg>
                                                        </div>
                                                        Sign Out
                                                    </Dropdown.Link>
                                                </div>
                                            </Dropdown.Content>
                                        </Dropdown>
                                    )}
                                </div>

                                {/* Mobile menu button */}
                                <div className="lg:hidden">
                                    <button
                                        onClick={() => setShowingNavigationDropdown(!showingNavigationDropdown)}
                                        className="inline-flex items-center justify-center rounded-xl p-3 text-gray-500 hover:text-[#6366F1] hover:bg-indigo-50 transition duration-300 border border-gray-300 hover:border-indigo-200"
                                    >
                                        <svg
                                            className="h-6 w-6"
                                            stroke="currentColor"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                className={!showingNavigationDropdown ? 'inline-flex' : 'hidden'}
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M4 6h16M4 12h16M4 18h16"
                                            />
                                            <path
                                                className={showingNavigationDropdown ? 'inline-flex' : 'hidden'}
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M6 18L18 6M6 6l12 12"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div className={`lg:hidden ${showingNavigationDropdown ? 'block' : 'hidden'} border-t border-gray-200 bg-white shadow-lg`}>
                    <div className="px-4 pt-4 pb-6 space-y-2">
                        {navItems.map((item) => (
                            <ResponsiveNavLink
                                key={item.name}
                                href={item.href}
                                active={item.active}
                                className="block px-4 py-3 text-base font-semibold text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 rounded-xl transition-all duration-300 border border-transparent hover:border-indigo-200"
                            >
                                <div className="flex items-center justify-between">
                                    <span>{item.name}</span>
                                    {item.active && (
                                        <span className="w-2 h-2 bg-[#6366F1] rounded-full animate-pulse"></span>
                                    )}
                                </div>
                            </ResponsiveNavLink>
                        ))}
                    </div>

                    {/* Mobile User Section */}
                    <div className="pt-6 pb-4 border-t border-gray-200">
                        {!auth?.user ? (
                            <div className="px-4 space-y-3">
                                <ResponsiveNavLink
                                    href={route('login')}
                                    className="w-full text-center bg-[#6366F1] text-white hover:bg-[#4F46E5] px-6 py-3 rounded-xl font-bold transition-all duration-300 border border-[#6366F1] hover:border-[#4F46E5]"
                                >
                                    Sign In
                                </ResponsiveNavLink>
                                <ResponsiveNavLink
                                    href={route('register')}
                                    className="w-full text-center border border-gray-300 text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:border-indigo-200"
                                >
                                    Create Account
                                </ResponsiveNavLink>
                            </div>
                        ) : (
                            <>
                                <div className="px-4 py-4 border-b border-gray-200">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-full flex items-center justify-center">
                                            <span className="text-white font-black text-sm">
                                                {auth.user.email === 'admin@gmail.com' ? 'A' : user?.name?.charAt(0)?.toUpperCase() || 'U'}
                                            </span>
                                        </div>
                                        <div>
                                            <div className="text-lg font-bold text-gray-900">{user?.name}</div>
                                            <div className="text-sm text-gray-500">{user?.email}</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-3 space-y-2 px-4">
                                    <ResponsiveNavLink
                                        href={route('profile.edit')}
                                        className="block px-4 py-3 text-gray-700 hover:text-[#6366F1] hover:bg-indigo-50 rounded-xl transition-all duration-300"
                                    >
                                        Profile Settings
                                    </ResponsiveNavLink>
                                    <ResponsiveNavLink
                                        method="post"
                                        href={route('logout')}
                                        as="button"
                                        className="w-full text-left px-4 py-3 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-300"
                                    >
                                        Sign Out
                                    </ResponsiveNavLink>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            {/* Page Header */}
            {header && (
                <header className="bg-gradient-to-r from-white to-gray-50 border-b border-gray-200 shadow-sm">
                    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                        <h1 className="text-4xl font-black text-gray-900">
                            {header}
                        </h1>
                    </div>
                </header>
            )}

            {/* Main Content */}
            <main className="bg-gradient-to-br from-white to-gray-50">
                {children}
            </main>
        </div>
    );
}