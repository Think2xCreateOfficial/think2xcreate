// Privacy policy styles
export const privacyStyles = {
  // Page Container
  page: "bg-white min-h-screen",
  container: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20",

  // Layout Grid (for desktop TOC + content)
  layoutGrid: "flex flex-col lg:flex-row gap-8 lg:gap-12",

  // Left Column - Table of Contents
  tocColumn: "lg:w-72 flex-shrink-0",
  tocWrapper: "lg:sticky lg:top-24",

  // Right Column - Content
  contentColumn: "flex-1 min-w-0",

  // Hero Section
  heroSection: "text-center mb-6 lg:mb-16",
  heroBadge: "inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 text-xs font-bold px-4 py-2 rounded-full mb-6",
  heroTitle: "text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4",
  heroSubtitle: "text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed",

  // Last Updated
  lastUpdated: "text-center mb-10 pb-6 border-b border-gray-100",
  lastUpdatedText: "text-sm text-gray-400 font-medium",

  // Section spacing
  sectionsContainer: "space-y-10",

  // Card styles (for sections)
  sectionCard: "bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-gray-200 transition-all duration-200",
  sectionInner: "p-6 sm:p-8",
  sectionHeader: "flex items-start gap-3 mb-4",
  sectionIcon: "text-2xl flex-shrink-0",
  sectionTitle: "text-xl sm:text-2xl font-bold text-gray-900",
  sectionContent: "space-y-4 text-gray-600 text-sm leading-relaxed",

  // Text styles
  paragraph: "text-gray-600 text-sm leading-relaxed",
  listContainer: "space-y-2 mt-3",
  listTitle: "font-semibold text-gray-800 text-sm mb-2",
  listItem: "flex items-start gap-2 text-gray-600 text-sm",
  listBullet: "text-yellow-500 mt-0.5 flex-shrink-0",
  listText: "leading-relaxed",

  // Contact card
  contactCard: "bg-gray-50 rounded-xl p-5 mt-3 space-y-2",
  contactItem: "flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-sm",
  contactLabel: "font-semibold text-gray-700 min-w-[100px]",
  contactValue: "text-gray-600 break-words",
  contactLink: "text-yellow-600 hover:text-yellow-700 transition-colors break-words",

  // TOC Styles
  tocContainer: "bg-gray-50 rounded-xl p-5",
  tocTitle: "text-sm font-black text-gray-900 uppercase tracking-wider mb-4",
  tocList: "space-y-2",
  tocItem: "text-sm text-gray-600 hover:text-yellow-600 transition-colors duration-200 cursor-pointer block py-1.5",
  tocItemActive: "text-yellow-600 font-semibold border-l-2 border-yellow-400 pl-3 -ml-0.5",
  tocItemInactive: "pl-4",

  // Divider
  divider: "border-t border-gray-100 my-6"
};

// Terms and condition styles 
export const termsStyles = {
  // Page Container
  page: "bg-gray-50 min-h-screen",
  container: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20",

  // Layout Grid (for desktop TOC + content)
  layoutGrid: "flex flex-col lg:flex-row gap-8 lg:gap-12",

  // Left Column - Table of Contents
  tocColumn: "lg:w-72 flex-shrink-0",
  tocWrapper: "lg:sticky lg:top-24",

  // Right Column - Content
  contentColumn: "flex-1 min-w-0",

  // Hero Section
  heroSection: "text-center mb-6 lg:mb-16",
  heroBadge: "inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 text-xs font-bold px-4 py-2 rounded-full mb-6",
  heroTitle: "text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4",
  heroSubtitle: "text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed",

  // Last Updated
  lastUpdated: "text-center mb-10 pb-6 border-b border-gray-200",
  lastUpdatedText: "text-sm text-gray-500 font-medium",

  // Section spacing
  sectionsContainer: "space-y-8",

  // Card styles (for sections)
  sectionCard: "bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition-shadow duration-200",
  sectionInner: "p-6 sm:p-8",
  sectionHeader: "flex items-start gap-3 mb-4",
  sectionIcon: "text-2xl flex-shrink-0",
  sectionTitle: "text-xl sm:text-2xl font-bold text-gray-900",
  sectionContent: "space-y-4 text-gray-600 text-sm leading-relaxed",

  // Text styles
  paragraph: "text-gray-600 text-sm leading-relaxed",
  listContainer: "space-y-2 mt-3",
  listTitle: "font-semibold text-gray-800 text-sm mb-2",
  listItem: "flex items-start gap-2 text-gray-600 text-sm",
  listBullet: "text-yellow-500 mt-0.5 flex-shrink-0",
  listText: "leading-relaxed",

  // Contact card
  contactCard: "bg-gray-50 rounded-xl p-5 mt-3 space-y-2",
  contactItem: "flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-sm",
  contactLabel: "font-semibold text-gray-700 min-w-[100px]",
  contactValue: "text-gray-600 break-words",
  contactLink: "text-yellow-600 hover:text-yellow-700 transition-colors break-words",

  // TOC Styles
  tocContainer: "bg-white border border-gray-100 rounded-xl p-5 shadow-sm",
  tocTitle: "text-sm font-black text-gray-900 uppercase tracking-wider mb-4",
  tocList: "space-y-2",
  tocItem: "text-sm text-gray-600 hover:text-yellow-600 transition-colors duration-200 cursor-pointer block py-1.5",
  tocItemActive: "text-yellow-600 font-semibold border-l-2 border-yellow-400 pl-3 -ml-0.5",
  tocItemInactive: "pl-4",

  // Divider
  divider: "border-t border-gray-100 my-6",

  // Emphasis
  strongText: "font-semibold text-gray-800",
  highlightBox: "bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm"
};