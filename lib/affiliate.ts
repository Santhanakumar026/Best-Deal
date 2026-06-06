export function getAffiliateDetails(url: string) {
  if (!url) return getFallback()
  const urlLower = url.toLowerCase()

  if (urlLower.includes('amazon.') || urlLower.includes('amzn.')) {
    return {
      storeName: 'Amazon',
      buttonText: 'Check Price on Amazon',
      fullButtonText: 'Check Latest Price on Amazon',
      bgColor: 'bg-white',
      textColor: 'text-black',
      hoverColor: 'hover:bg-gray-100',
      shadowColor: 'shadow-orange-500/20',
      gradient: 'from-orange-500 to-yellow-500', // Only used if gradient logic applied
      logoType: 'image',
      logoUrl: 'https://img.icons8.com/color/96/amazon.png',
    }
  }

  if (urlLower.includes('flipkart.com')) {
    return {
      storeName: 'Flipkart',
      buttonText: 'Check Price on Flipkart',
      fullButtonText: 'Check Latest Price on Flipkart',
      bgColor: 'bg-[#047BD5]',
      textColor: 'text-white',
      hoverColor: 'hover:bg-[#047BD5]/90',
      shadowColor: 'shadow-blue-500/20',
      gradient: 'from-[#047BD5] to-[#2874F0]',
      logoType: 'text',
      logoText: 'f',
    }
  }

  if (urlLower.includes('myntra.com')) {
    return {
      storeName: 'Myntra',
      buttonText: 'Check Price on Myntra',
      fullButtonText: 'Check Latest Price on Myntra',
      bgColor: 'bg-[#FF3F6C]',
      textColor: 'text-white',
      hoverColor: 'hover:bg-[#FF3F6C]/90',
      shadowColor: 'shadow-pink-500/20',
      gradient: 'from-[#FF3F6C] to-[#E33B62]',
      logoType: 'text',
      logoText: 'M',
    }
  }

  if (urlLower.includes('meesho.com')) {
    return {
      storeName: 'Meesho',
      buttonText: 'Check Price on Meesho',
      fullButtonText: 'Check Latest Price on Meesho',
      bgColor: 'bg-[#F43397]',
      textColor: 'text-white',
      hoverColor: 'hover:bg-[#F43397]/90',
      shadowColor: 'shadow-pink-400/20',
      gradient: 'from-[#F43397] to-[#E22789]',
      logoType: 'image',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Meesho-final-logo_%281%29.jpg',
    }
  }

  return getFallback()
}

function getFallback() {
  return {
    storeName: 'Store',
    buttonText: 'Check Price',
    fullButtonText: 'Check Latest Price',
    bgColor: 'bg-primary',
    textColor: 'text-primary-foreground',
    hoverColor: 'hover:bg-primary/90',
    shadowColor: 'shadow-primary/20',
    gradient: 'from-primary to-accent',
    logoType: 'icon',
  }
}
