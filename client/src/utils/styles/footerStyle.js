
export const footerStyles = {
  footer: "bg-gray-900 border-t border-gray-800 text-gray-400",
  container: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 md:pb-6",
  grid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8",
  
  // Brand column styles
  brandColumn: "flex flex-col gap-5 border-b lg:border-b-0 lg:border-r border-gray-800 pb-4 lg:pb-0 lg:pr-4",
  logoContainer: "flex items-center gap-3 group cursor-pointer",
  logoBox: "w-12 h-12 bg-yellow-400 flex items-center justify-center transition-transform duration-200 group-hover:scale-105 rounded-lg",
  logoText: "font-bold text-white text-xl font-display tracking-tight",
  logoHighlight: "text-yellow-400",
  description: "text-sm text-gray-400 leading-relaxed max-w-xs mt-1",
  
  image: "h-10 w-auto object-contain",
  imageWrapper: "flex items-center",

  // Link column styles
  linkColumn: "space-y-4 min-w-0",
  linkHeading: "text-sm font-bold text-white uppercase tracking-wider mb-3",
  linkList: "flex flex-col gap-3",
  linkItem: "text-sm text-gray-400 hover:text-yellow-400 transition-colors duration-200 font-medium inline-block",
  linkActive: "text-yellow-400 font-semibold",
  
  // Social links
  socialContainer: "flex items-center gap-4 mt-6",
  socialLink: "text-gray-400 hover:text-yellow-400 transition-colors duration-200 bg-gray-800 p-2 rounded-full",
  socialIcon: "w-5 h-5",
  
  // Bottom bar styles
  bottomBar: "flex flex-col md:flex-row items-center justify-between gap-4 mt-6 pt-6 border-t border-gray-800",
  copyright: "text-sm text-gray-500 font-medium text-center md:text-left",
  credit: "text-sm text-gray-500 font-medium flex items-center gap-1"
};