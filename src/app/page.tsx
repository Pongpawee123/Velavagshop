'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingBag,
  MessageSquare,
  X,
  Send,
  Search,
  ChevronRight,
  Heart,
  Star,
  Check,
  Sparkles,
  Package,
  CreditCard,
  Truck,
  ArrowRight,
  Menu,
  Grid3X3,
  LayoutList
} from 'lucide-react'

// ============================================
// PRODUCT DATA - 18 Luxury Bags
// ============================================

interface Product {
  id: string
  name: string
  nameEn: string
  price: number
  material: string
  dimensions: string
  category: 'tote' | 'crossbody' | 'clutch' | 'backpack'
  colors: string[]
  story: string
  image: string
  featured?: boolean
}

const products: Product[] = [
  {
    id: '1',
    name: 'The Classic Shopper',
    nameEn: 'The Classic Shopper',
    price: 12900,
    material: 'Italian Grain Leather',
    dimensions: '35cm x 42cm x 15cm',
    category: 'tote',
    colors: ['Stone', 'Charcoal', 'Sand', 'Black'],
    story: 'ได้แรงบันดาลใจจากผู้หญิงทำงานยุคใหม่ The Classic Shopper ถูกออกแบบมาเพื่อการใช้งานในชีวิตประจำวันอย่างมีสไตล์ ด้วยความจุที่กว้างขวางและดีไซน์ที่เรียบหรู กระเป๋าใบนี้เป็นเพื่อนคู่ใจที่เหมาะกับทุกโอกาส ตั้งแต่การประชุมสำคัญไปจนถึงการพบปะสังสรรค์ยามเย็น',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80',
    featured: true
  },
  {
    id: '2',
    name: ' Milano Crossbody',
    nameEn: 'Milano Crossbody',
    price: 8900,
    material: 'Pebbled Leather',
    dimensions: '25cm x 18cm x 8cm',
    category: 'crossbody',
    colors: ['Cognac', 'Black', 'Cream'],
    story: 'การผสานรวมระหว่างความเป็นอิตาลีและความทันสมัย Milano Crossbody มาพร้อมสายสะพายที่ปรับความยาวได้และกระเป๋าซิปหลายช่อง เหมาะสำหรับการเดินทางในเมืองและการใช้ชีวิตแบบวันต่อวันอย่างสะดวกสบาย',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
    featured: true
  },
  {
    id: '3',
    name: 'Evening Elegance',
    nameEn: 'Evening Elegance',
    price: 7500,
    material: 'Satin with Gold Hardware',
    dimensions: '22cm x 14cm x 6cm',
    category: 'clutch',
    colors: ['Champagne', 'Noir', 'Burgundy'],
    story: 'สร้างขึ้นสำหรับช่วงเวลาพิเศษ Evening Elegance เป็นความงามที่ลงตัวของการออกแบบอย่างประณีต ด้วยการผสมผสานของผ้าซาตินเรียบหรูและฮาร์ดแวร์สีทอง ทำให้กระเป๋าใบนี้กลายเป็นเครื่องประดับที่สมบูรณ์แบบสำหรับงานรับประทานอาหารค่ำและงานกาล่า',
    image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&q=80',
    featured: true
  },
  {
    id: '4',
    name: 'Urban Explorer Backpack',
    nameEn: 'Urban Explorer Backpack',
    price: 14500,
    material: 'Water-Resistant Canvas & Leather Trim',
    dimensions: '45cm x 30cm x 18cm',
    category: 'backpack',
    colors: ['Olive', 'Charcoal', 'Navy'],
    story: 'ออกแบบมาเพื่อนักผจญภัยในเมือง Urban Explorer ผสมผสานฟังก์ชันการใช้สอยกับสไตล์ที่เรียบง่าย มีช่องใส่แล็ปท็อปขนาด 15 นิ้วและช่องเก็บของหลายชั้น เหมาะสำหรับชีวิตที่เคลื่อนไหวไม่หยุดนิ่ง',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    featured: true
  },
  {
    id: '5',
    name: 'The Minimal Tote',
    nameEn: 'The Minimal Tote',
    price: 9900,
    material: 'Butter-Soft Leather',
    dimensions: '38cm x 35cm x 12cm',
    category: 'tote',
    colors: ['Blush', 'Stone', 'Black'],
    story: 'ความเรียบง่ายในรูปแบบที่สวยงาม The Minimal Tote ฉลองความงามของความน้อย ด้วยโครงสร้างที่สะอาดตาและผิวหนังที่นุ่มนวล กระเป๋าใบนี้เป็นตัวแทนของความซับซ้อนในรูปแบบที่เรียบง่าย',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80',
  },
  {
    id: '6',
    name: 'Petite Crossbody',
    nameEn: 'Petite Crossbody',
    price: 6900,
    material: 'Smooth Calfskin',
    dimensions: '18cm x 14cm x 5cm',
    category: 'crossbody',
    colors: ['Rose', 'Black', 'Tan'],
    story: 'ขนาดกะทัดรัดแต่มีเสน่ห์ Petite Crossbody พิสูจน์ว่าสิ่งที่ดีมาในแพ็คเก็จเล็กๆ ด้วยขนาดที่เหมาะสำหรับใส่ของจำเป็นทั้งหมด พร้อมดีไซน์ที่เข้ากับทุกชุด',
    image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=800&q=80',
  },
  {
    id: '7',
    name: 'Statement Clutch',
    nameEn: 'Statement Clutch',
    price: 8200,
    material: 'Embossed Crocodile Leather',
    dimensions: '28cm x 16cm x 4cm',
    category: 'clutch',
    colors: ['Emerald', 'Black', 'Ruby'],
    story: 'กล้าแสดงความเป็นตัวเอง Statement Clutch มาพร้อมลวดลายผิวจระเข้ที่หรูหราและโครงสร้างที่แข็งแรง สร้างขึ้นเพื่อผู้ที่ต้องการสร้างความประทับใจที่ไม่ลืมเลือน',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80',
  },
  {
    id: '8',
    name: 'Heritage Backpack',
    nameEn: 'Heritage Backpack',
    price: 16500,
    material: 'Full-Grain Leather',
    dimensions: '42cm x 28cm x 15cm',
    category: 'backpack',
    colors: ['Saddle', 'Espresso', 'Black'],
    story: 'ดึงแรงบันดาลใจจากกระเป๋าเดินทางคลาสสิก Heritage Backpack สร้างขึ้นจากหนังเต็มเนื้อที่จะสวยงามยิ่งขึ้นตามกาลเวลา เป็นมรดกตกทอดที่จะอยู่กับคุณไปตลอดชีวิต',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
  },
  {
    id: '9',
    name: 'Artisan Tote',
    nameEn: 'Artisan Tote',
    price: 15200,
    material: 'Hand-Woven Leather',
    dimensions: '36cm x 40cm x 14cm',
    category: 'tote',
    colors: ['Natural', 'Smoke', 'Mocha'],
    story: 'ผลงานฝีมือช่างศิลป์ Artisan Tote แต่ละใบใช้เวลาถักทอด้วยมือกว่า 40 ชั่วโมง ผลลัพธ์คือชิ้นงานศิลปะที่ใช้งานได้จริงและไม่เหมือนใคร',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80',
  },
  {
    id: '10',
    name: 'Sleek Crossbody',
    nameEn: 'Sleek Crossbody',
    price: 7800,
    material: 'Matte Leather',
    dimensions: '24cm x 16cm x 7cm',
    category: 'crossbody',
    colors: ['Graphite', 'Sand', 'Ivory'],
    story: 'ความทันสมัยในทุกรายละเอียด Sleek Crossbody มาพร้อมผิวหนังแมตท์ที่ดูทันสมัยและสายสะพายที่สามารถถอดได้ ทำให้สามารถเปลี่ยนเป็น clutch ได้ตามต้องการ',
    image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=800&q=80',
  },
  {
    id: '11',
    name: 'Box Clutch',
    nameEn: 'Box Clutch',
    price: 5900,
    material: 'Lacquered Leather',
    dimensions: '20cm x 12cm x 5cm',
    category: 'clutch',
    colors: ['Pearl', 'Onyx', 'Coral'],
    story: 'แรงบันดาลใจจากกล่องเครื่องประดับโบราณ Box Clutch มีโครงสร้างแข็งแรงพร้อมผิวเคลือบเงาที่สะท้อนแสงอย่างสวยงาม เหมาะสำหรับเก็บสิ่งของมีค่าของคุณ',
    image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&q=80',
  },
  {
    id: '12',
    name: 'Weekend Backpack',
    nameEn: 'Weekend Backpack',
    price: 12800,
    material: 'Nubuck Leather',
    dimensions: '48cm x 32cm x 20cm',
    category: 'backpack',
    colors: ['Sandstone', 'Charcoal', 'Forest'],
    story: 'เพื่อนคู่ใจสำหรับการหลบหนีในวันหยุดสุดสัปดาห์ Weekend Backpack มีความจุมหาศาลพร้อมความนุ่มนวลของหนังนูบั๊ก ให้ความรู้สึกผ่อนคลายแต่ยังคงความหรูหรา',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
  },
  {
    id: '13',
    name: 'Office Tote',
    nameEn: 'Office Tote',
    price: 11900,
    material: 'Structured Leather',
    dimensions: '40cm x 32cm x 14cm',
    category: 'tote',
    colors: ['Navy', 'Bordeaux', 'Black'],
    story: 'ออกแบบมาเพื่อมืออาชีพยุคใหม่ Office Tote มีช่องแยกสำหรับแล็ปท็อป เอกสาร และของใช้ส่วนตัว พร้อมโครงสร้างที่คงรูปทรงได้อย่างสมบูรณ์แม้ใส่ของมาก',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80',
  },
  {
    id: '14',
    name: 'Chain Crossbody',
    nameEn: 'Chain Crossbody',
    price: 9400,
    material: 'Quilted Leather & Gold Chain',
    dimensions: '22cm x 15cm x 6cm',
    category: 'crossbody',
    colors: ['Cream', 'Black', 'Blush'],
    story: 'บุปผาคลาสสิกพบกับความทันสมัย Chain Crossbody มาพร้อมสายโซ่ทองที่สามารถสวมใส่ได้หลายแบบ เป็นสัญลักษณ์ของความซับซ้อนแบบฝรั่งเศส',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80',
  },
  {
    id: '15',
    name: 'Envelope Clutch',
    nameEn: 'Envelope Clutch',
    price: 4800,
    material: 'Saffiano Leather',
    dimensions: '26cm x 15cm x 3cm',
    category: 'clutch',
    colors: ['Red', 'Black', 'Nude'],
    story: 'ดีไซน์ไอคอนนิกที่ผ่านกาลเวลา Envelope Clutch มีรูปทรงสามเหลี่ยมที่เป็นเอกลักษณ์และหนังซาฟฟิอาโนที่ทนทาน เป็นความคลาสสิกที่ไม่เคยตกยุค',
    image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&q=80',
  },
  {
    id: '16',
    name: 'Travel Backpack',
    nameEn: 'Travel Backpack',
    price: 18900,
    material: 'Ballistic Nylon & Leather',
    dimensions: '52cm x 35cm x 22cm',
    category: 'backpack',
    colors: ['Black', 'Olive', 'Navy'],
    story: 'สร้างขึ้นสำหรับนักเดินทางตัวจริง Travel Backpack ผสมผสานความทนทานของไนล่อนบัลลิสติกกับความหรูหราของหนังแท้ พร้อมฟีเจอร์ความปลอดภัยสำหรับการเดินทางระหว่างประเทศ',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
  },
  {
    id: '17',
    name: 'Soft Bucket Tote',
    nameEn: 'Soft Bucket Tote',
    price: 10500,
    material: 'Slouchy Leather',
    dimensions: '32cm x 38cm x 18cm',
    category: 'tote',
    colors: ['Taupe', 'Black', 'Camel'],
    story: 'การผสานระหว่างรูปทรงถังและดีไซน์โท้ท Soft Bucket Tote นำเสนอความเป็นกันเองของกระเป๋าถังกับความกว้างขวางของโท้ท สร้างสรรค์สไตล์ที่ไม่เหมือนใคร',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80',
  },
  {
    id: '18',
    name: 'Mini Crossbody',
    nameEn: 'Mini Crossbody',
    price: 5200,
    material: 'Patent Leather',
    dimensions: '15cm x 12cm x 4cm',
    category: 'crossbody',
    colors: ['Silver', 'Black', 'Pink'],
    story: 'ขนาดเล็กแต่มีพลัง Mini Crossbody เป็นตัวเลือกที่สมบูรณ์แบบสำหรับค่ำคืนในเมือง ด้วยผิวหนังเคลือบเงาที่ดึงดูดสายตาและขนาดที่พอดีมือ',
    image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=800&q=80',
  }
]

// ============================================
// TYPE DEFINITIONS
// ============================================

interface CartItem extends Product {
  quantity: number
  selectedColor: string
}

interface ChatMessage {
  id: string
  type: 'user' | 'bot'
  content: string
  products?: Product[]
  timestamp: Date
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

const formatPrice = (price: number) => {
  return `฿${price.toLocaleString()}`
}

const getCategoryName = (category: Product['category']) => {
  const names: Record<Product['category'], string> = {
    tote: 'โท้ท',
    crossbody: 'ครอสบอดี้',
    clutch: 'คลัตช์',
    backpack: 'แบ็คแพ็ค'
  }
  return names[category]
}

// ============================================
// CONFETTI COMPONENT
// ============================================

const Confetti = () => {
  const colors = ['#C4A77D', '#8B8178', '#D4C4B5', '#A67B5B', '#2C2C2C']

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]">
      {Array.from({ length: 100 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{
            opacity: 1,
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
            y: -20,
            rotate: 0
          }}
          animate={{
            opacity: [1, 1, 0],
            y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 100,
            rotate: Math.random() * 360 * 3
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: Math.random() * 0.5,
            ease: 'easeOut'
          }}
          className="absolute w-3 h-3"
          style={{
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            borderRadius: Math.random() > 0.5 ? '50%' : '0%',
            transform: `rotate(${Math.random() * 360}deg)`
          }}
        />
      ))}
    </div>
  )
}

// ============================================
// MAIN APPLICATION
// ============================================

export default function VELAStore() {
  // State Management
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'bot',
      content: 'สวัสดีค่ะ ยินดีต้อนรับสู่ VELA ✨\n\nหนูชื่อ &quot;วีล่า&quot; ที่ปรึกษาส่วนตัวของคุณ หนูพร้อมช่วยคุณค้นหากระเป๋าที่ใช่ แนะนำสินค้าที่เหมาะกับไลฟ์สไตล์ หรือตอบทุกคำถามเกี่ยวกับคอลเลกชั่นของเรา\n\nคุณกำลังมองหากระเป๋าประเภทไหนอยู่คะ?',
      timestamp: new Date()
    }
  ])
  const [chatInput, setChatInput] = useState('')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showConfetti, setShowConfetti] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const chatEndRef = useRef<HTMLDivElement>(null)
  const chatInputRef = useRef<HTMLInputElement>(null)

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages])

  // Focus chat input when opened
  useEffect(() => {
    if (isChatOpen) {
      setTimeout(() => chatInputRef.current?.focus(), 300)
    }
  }, [isChatOpen])

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.material.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory
    return matchesSearch && matchesCategory
  })

  // Cart functions
  const addToCart = useCallback((product: Product, color?: string) => {
    const selectedColor = color || product.colors[0]
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedColor === selectedColor)
      if (existing) {
        return prev.map(item =>
          item.id === product.id && item.selectedColor === selectedColor
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1, selectedColor }]
    })
  }, [])

  const removeFromCart = useCallback((productId: string, color: string) => {
    setCart(prev => prev.filter(item => !(item.id === productId && item.selectedColor === color)))
  }, [])

  const updateQuantity = useCallback((productId: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, color)
      return
    }
    setCart(prev => prev.map(item =>
      item.id === productId && item.selectedColor === color
        ? { ...item, quantity }
        : item
    ))
  }, [removeFromCart])

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  // Chat bot logic
  const processMessage = useCallback(async (message: string) => {
    const lowerMessage = message.toLowerCase()

    // Greeting responses
    if (lowerMessage.match(/สวัสดี|หวัดดี|hi|hello|hey/)) {
      return {
        content: 'สวัสดีค่ะ! วันนี้หนูสามารถช่วยอะไรคุณได้บ้างคะ? 😊\n\n• ค้นหากระเป๋าตามประเภท (โท้ท, ครอสบอดี้, คลัตช์, แบ็คแพ็ค)\n• ดูสินค้าแนะนำ\n• สั่งซื้อสินค้า\n• ตอบคำถามเกี่ยวกับสินค้า',
        products: []
      }
    }

    // Work bag / Office bag
    if (lowerMessage.match(/ทำงาน|office|คลาสสิก|ใหญ่|เอกสาร|โน้ตบุ๊ค|โท้ท/)) {
      const workBags = products.filter(p => p.category === 'tote').slice(0, 3)
      return {
        content: 'กระเป๋าสำหรับทำงานเป็นตัวเลือกที่ยอดเยี่ยมค่ะ! ✨\n\nหนูขอแนะนำกระเป๋าโท้ทที่มีความจุมากและดีไซน์เรียบหรู เหมาะสำหรับใส่เอกสาร โน้ตบุ๊ค และของใช้จำเป็นอื่นๆ:',
        products: workBags
      }
    }

    // Crossbody
    if (lowerMessage.match(/ครอสบอดี้|crossbody|สะพายข้าง|เล็ก|พกพา/)) {
      const crossbodyBags = products.filter(p => p.category === 'crossbody').slice(0, 3)
      return {
        content: 'กระเป๋าครอสบอดี้เป็นตัวเลือกที่นิยมมากค่ะ! 🌟\n\nสะดวกสบาย พกพาง่าย และเข้ากับทุกสไตล์ หนูขอแนะนำ:',
        products: crossbodyBags
      }
    }

    // Clutch / Evening
    if (lowerMessage.match(/คลัตช์|clutch|งานเลี้ยง|ราตรี|เย็น|evening|party|งานนอก/)) {
      const clutchBags = products.filter(p => p.category === 'clutch').slice(0, 3)
      return {
        content: 'สำหรับงานเลี้ยงและโอกาสพิเศษค่ะ! 💫\n\nกระเป๋าคลัตช์ของเราออกแบบมาเพื่อเสริมความสวยงามของคุณในค่ำคืนพิเศษ หนูขอแนะนำ:',
        products: clutchBags
      }
    }

    // Backpack
    if (lowerMessage.match(/แบ็คแพ็ค|backpack|เดินทาง|travel|เที่ยว|ใส่ของเยอะ/)) {
      const backpacks = products.filter(p => p.category === 'backpack').slice(0, 3)
      return {
        content: 'กระเป๋าแบ็คแพ็คเหมาะสำหรับการเดินทางและใช้ชีวิตแบบ active ค่ะ! 🎒\n\nหนูขอแนะนำแบ็คแพ็คที่ผสมผสานความทนทานกับดีไซน์ที่หรูหรา:',
        products: backpacks
      }
    }

    // Checkout / Buy
    if (lowerMessage.match(/ซื้อ|checkout|สั่งซื้อ|จ่ายเงิน|ยืนยัน|ซื้อเลย|ตะกร้า/)) {
      if (cart.length === 0) {
        return {
          content: 'ตะกร้าของคุณยังว่างอยู่ค่ะ 🛒\n\nลองเพิ่มสินค้าที่คุณสนใจก่อน แล้วหนูจะช่วยดำเนินการสั่งซื้อให้ค่ะ',
          products: []
        }
      }
      return {
        content: `ยอดรวมในตะกร้า: ${formatPrice(cartTotal)}\n\nกำลังดำเนินการชำระเงิน... ✨`,
        products: [],
        action: 'checkout'
      }
    }

    // Price inquiry
    if (lowerMessage.match(/ราคา|เท่าไหร่|บาท|price/)) {
      return {
        content: 'กระเป๋าของเรามีราคาตั้งแต่ ฿4,800 - ฿18,900 ค่ะ 💰\n\n• คลัตช์: ฿4,800 - ฿8,200\n• ครอสบอดี้: ฿5,200 - ฿9,400\n• โท้ท: ฿9,900 - ฿15,200\n• แบ็คแพ็ค: ฿12,800 - ฿18,900\n\nทุกชิ้นทำจากวัสดุคุณภาพสูง พร้อมรับประกัน 2 ปีค่ะ',
        products: []
      }
    }

    // Material inquiry
    if (lowerMessage.match(/วัสดุ|หนัง|leather|ผ้า|material/)) {
      return {
        content: 'เราใช้วัสดุคุณภาพสูงทุกชิ้นค่ะ 🏆\n\n• Italian Grain Leather - หนังเม็ดจากอิตาลี\n• Pebbled Leather - หนังเนื้อนูน\n• Full-Grain Leather - หนังเต็มเนื้อ\n• Saffiano Leather - หนังซาฟฟิอาโน\n• Butter-Soft Leather - หนังนุ่มเนียน\n\nทุกชิ้นผ่านการคัดสรรอย่างพิถีพิถัน เพื่อความทนทานและความงามที่ยั่งยืนค่ะ',
        products: []
      }
    }

    // Recommendation
    if (lowerMessage.match(/แนะนำ|recommend|เจ๋ง|ดี|สวย|popular|ยอดนิยม/)) {
      const featured = products.filter(p => p.featured)
      return {
        content: 'นี่คือสินค้าขายดีของเราค่ะ! ⭐\n\nแต่ละชิ้นได้รับความนิยมจากลูกค้าของเรา เพราะคุณภาพและดีไซน์ที่เหนือกว่า:',
        products: featured
      }
    }

    // Color inquiry about selected product
    if (selectedProduct && lowerMessage.match(/สี|color|สีอะไรบ้าง/)) {
      return {
        content: `${selectedProduct.name} มีให้เลือก ${selectedProduct.colors.length} สีค่ะ:\n\n${selectedProduct.colors.map(c => `• ${c}`).join('\n')}\n\nคุณสนใจสีไหนเป็นพิเศษคะ?`,
        products: []
      }
    }

    // Size inquiry about selected product
    if (selectedProduct && lowerMessage.match(/ขนาด|size|กว้าง|ยาว|ใหญ่/)) {
      return {
        content: `${selectedProduct.name}\n\n📐 ขนาด: ${selectedProduct.dimensions}\n🎨 วัสดุ: ${selectedProduct.material}\n\nกระเป๋าใบนี้${selectedProduct.category === 'tote' ? 'มีความจุมาก เหมาะสำหรับใส่ของใช้ประจำวัน' : selectedProduct.category === 'crossbody' ? 'ขนาดกะทัดรัด เหมาะกับการพกพา' : selectedProduct.category === 'clutch' ? 'ขนาดพอดีมือ เหมาะกับงานราตรี' : 'มีความจุดี เหมาะกับการเดินทาง'}ค่ะ`,
        products: []
      }
    }

    // Default response
    return {
      content: 'หนูเข้าใจแล้วค่ะ 💭\n\nหนูสามารถช่วยคุณ:\n• ค้นหากระเป๋าตามประเภท (โท้ท, ครอสบอดี้, คลัตช์, แบ็คแพ็ค)\n• ดูราคาและวัสดุ\n• แนะนำสินค้ายอดนิยม\n• สั่งซื้อสินค้า\n\nลองบอกหนูว่าคุณกำลังมองหาอะไรคะ? 😊',
      products: []
    }
  }, [cart, cartTotal, selectedProduct])

  const handleSendMessage = useCallback(async () => {
    if (!chatInput.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: chatInput,
      timestamp: new Date()
    }

    setChatMessages(prev => [...prev, userMessage])
    setChatInput('')

    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700))

    const response = await processMessage(chatInput)

    const botMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      type: 'bot',
      content: response.content,
      products: response.products,
      timestamp: new Date()
    }

    setChatMessages(prev => [...prev, botMessage])

    // Handle checkout action
    if (response.action === 'checkout') {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setShowConfetti(true)
      setCart([])
      setIsCartOpen(false)

      const successMessage: ChatMessage = {
        id: (Date.now() + 2).toString(),
        type: 'bot',
        content: '🎉 สั่งซื้อสำเร็จ!\n\nขอบคุณที่เลือก VELA ค่ะ\n\n📦 คำสั่งซื้อของคุณจะถูกจัดส่งภายใน 3-5 วันทำการ\n📧 อีเมลยืนยันการสั่งซื้อถูกส่งไปยังอีเมลของคุณแล้ว\n\nหวังว่าคุณจะมีความสุขกับกระเป๋าใหม่ค่ะ! 💕',
        timestamp: new Date()
      }
      setChatMessages(prev => [...prev, successMessage])

      setTimeout(() => setShowConfetti(false), 5000)
    }
  }, [chatInput, processMessage])

  // Add product to cart from chat
  const handleAddToCartFromChat = useCallback((product: Product) => {
    addToCart(product)
    const botMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'bot',
      content: `เพิ่ม "${product.name}" ลงตะกร้าแล้วค่ะ! ✅\n\nสี: ${product.colors[0]}\nราคา: ${formatPrice(product.price)}\n\nต้องการสั่งซื้อเลยหรือเลือกสินค้าเพิ่มคะ?`,
      timestamp: new Date()
    }
    setChatMessages(prev => [...prev, botMessage])
  }, [addToCart])

  // Handle Enter key in chat
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="min-h-screen bg-[#FAFAF9] font-sans">
      {/* Google Fonts */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

        .font-serif {
          font-family: 'Playfair Display', serif;
        }

        .font-sans {
          font-family: 'Inter', sans-serif;
        }

        ::-webkit-scrollbar {
          width: 6px;
        }

        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }

        ::-webkit-scrollbar-thumb {
          background: #c4a77d;
          border-radius: 3px;
        }
      `}</style>

      {/* Confetti Animation */}
      <AnimatePresence>
        {showConfetti && <Confetti />}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#C4A77D] to-[#8B8178] rounded-sm" />
              <h1 className="font-serif text-2xl tracking-[0.3em] text-stone-900">VELA</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {['all', 'tote', 'crossbody', 'clutch', 'backpack'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-sm tracking-wide transition-colors ${
                    activeCategory === cat
                      ? 'text-[#C4A77D] font-medium'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {cat === 'all' ? 'ทั้งหมด' : getCategoryName(cat as Product['category'])}
                </button>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="hidden sm:flex items-center bg-stone-100 rounded-full px-4 py-2">
                <Search className="w-4 h-4 text-stone-400 mr-2" />
                <input
                  type="text"
                  placeholder="ค้นหา..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-sm w-32 lg:w-48 focus:outline-none placeholder:text-stone-400"
                />
              </div>

              {/* View Toggle */}
              <div className="hidden lg:flex items-center border border-stone-200 rounded-full p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-full transition-colors ${
                    viewMode === 'grid' ? 'bg-stone-900 text-white' : 'text-stone-500 hover:text-stone-700'
                  }`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-full transition-colors ${
                    viewMode === 'list' ? 'bg-stone-900 text-white' : 'text-stone-500 hover:text-stone-700'
                  }`}
                >
                  <LayoutList className="w-4 h-4" />
                </button>
              </div>

              {/* Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 hover:bg-stone-100 rounded-full transition-colors"
              >
                <ShoppingBag className="w-5 h-5 text-stone-700" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-[#C4A77D] text-white text-xs rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>

              {/* Mobile Menu */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="md:hidden p-2 hover:bg-stone-100 rounded-full transition-colors"
              >
                <Menu className="w-5 h-5 text-stone-700" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/20 z-50"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-white z-50 shadow-xl"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-serif text-xl tracking-[0.2em]">VELA</h2>
                  <button onClick={() => setIsMobileMenuOpen(false)}>
                    <X className="w-5 h-5 text-stone-500" />
                  </button>
                </div>

                {/* Mobile Search */}
                <div className="flex items-center bg-stone-100 rounded-full px-4 py-2 mb-6">
                  <Search className="w-4 h-4 text-stone-400 mr-2" />
                  <input
                    type="text"
                    placeholder="ค้นหา..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent text-sm w-full focus:outline-none"
                  />
                </div>

                {/* Categories */}
                <nav className="space-y-2">
                  {['all', 'tote', 'crossbody', 'clutch', 'backpack'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => {
                        setActiveCategory(cat)
                        setIsMobileMenuOpen(false)
                      }}
                      className={`block w-full text-left px-4 py-3 rounded-lg transition-colors ${
                        activeCategory === cat
                          ? 'bg-stone-100 text-[#C4A77D]'
                          : 'text-stone-600 hover:bg-stone-50'
                      }`}
                    >
                      {cat === 'all' ? 'ทั้งหมด' : getCategoryName(cat as Product['category'])}
                    </button>
                  ))}
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-stone-100 to-[#FAFAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm tracking-[0.3em] text-[#C4A77D] mb-4"
            >
              NEW COLLECTION 2024
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-stone-900 mb-6"
            >
              ความงามที่เหนือกาลเวลา
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-stone-600 text-lg max-w-2xl mx-auto mb-8"
            >
              ค้นพบคอลเลกชั่นกระเป๋าหนังแท้ที่ผสมผสานงานฝีมือช่างศิลป์กับดีไซน์ร่วมสมัย
              สร้างสรรค์ขึ้นเพื่อผู้หญิงที่มีสไตล์
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              onClick={() => setIsChatOpen(true)}
              className="inline-flex items-center gap-2 bg-stone-900 text-white px-8 py-4 rounded-full hover:bg-stone-800 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>ปรึกษา Personal Shopper</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-serif text-2xl sm:text-3xl text-stone-900">สินค้าแนะนำ</h3>
            <ChevronRight className="w-5 h-5 text-stone-400" />
          </div>

          {/* Products Grid */}
          <div className={`grid gap-6 ${
            viewMode === 'grid'
              ? 'grid-cols-2 lg:grid-cols-4'
              : 'grid-cols-1 lg:grid-cols-2'
          }`}>
            <AnimatePresence mode="wait">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                  className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer ${
                    viewMode === 'list' ? 'flex' : ''
                  }`}
                  onClick={() => setSelectedProduct(product)}
                >
                  {/* Image */}
                  <div className={`relative overflow-hidden ${
                    viewMode === 'list' ? 'w-48 flex-shrink-0' : 'aspect-square'
                  }`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.featured && (
                      <div className="absolute top-3 left-3 bg-[#C4A77D] text-white text-xs px-2 py-1 rounded-full">
                        แนะนำ
                      </div>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        addToCart(product)
                      }}
                      className="absolute bottom-3 right-3 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-[#C4A77D] hover:text-white"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Info */}
                  <div className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                    <p className="text-xs text-[#C4A77D] tracking-wide mb-1">
                      {getCategoryName(product.category)}
                    </p>
                    <h4 className="font-medium text-stone-900 mb-1 truncate">{product.name}</h4>
                    <p className="text-xs text-stone-500 mb-2">{product.material}</p>
                    <div className="flex items-center justify-between">
                      <p className="font-serif text-lg text-stone-900">{formatPrice(product.price)}</p>
                      <div className="flex gap-1">
                        {product.colors.slice(0, 3).map((color, i) => (
                          <div
                            key={i}
                            className="w-3 h-3 rounded-full border border-stone-200"
                            style={{
                              backgroundColor: color.toLowerCase() === 'black' ? '#1a1a1a' :
                                             color.toLowerCase() === 'stone' ? '#8B8178' :
                                             color.toLowerCase() === 'sand' ? '#C4A77D' :
                                             color.toLowerCase() === 'charcoal' ? '#36454F' :
                                             color.toLowerCase() === 'cream' ? '#F5F5DC' :
                                             color.toLowerCase() === 'navy' ? '#000080' :
                                             color.toLowerCase() === 'burgundy' ? '#800020' :
                                             color.toLowerCase() === 'olive' ? '#808000' :
                                             color.toLowerCase() === 'cognac' ? '#834333' :
                                             '#D4C4B5'
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <Package className="w-16 h-16 text-stone-300 mx-auto mb-4" />
              <p className="text-stone-500">ไม่พบสินค้าที่ค้นหา</p>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Truck, title: 'จัดส่งฟรี', desc: 'ฟรีค่าจัดส่งทุกออเดอร์ทั่วประเทศ' },
              { icon: CreditCard, title: 'ชำระเงินปลอดภัย', desc: 'รองรับบัตรเครดิตและโมบายล์แบงก์กิ้ง' },
              { icon: Package, title: 'รับประกัน 2 ปี', desc: 'รับประกันคุณภาพสินค้าทุกชิ้น' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                  <feature.icon className="w-6 h-6 text-[#C4A77D]" />
                </div>
                <h4 className="font-medium text-stone-900 mb-2">{feature.title}</h4>
                <p className="text-sm text-stone-500">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#C4A77D] to-[#8B8178] rounded-sm" />
              <span className="font-serif text-2xl tracking-[0.3em]">VELA</span>
            </div>
            <p className="text-stone-400 text-sm text-center">
              © 2024 VELA. สงวนลิขสิทธิ์. กระเป๋าหนังแท้ผลิตจากวัสดุคุณภาพสูง
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-stone-400 hover:text-white text-sm">เกี่ยวกับเรา</a>
              <a href="#" className="text-stone-400 hover:text-white text-sm">ติดต่อ</a>
              <a href="#" className="text-stone-400 hover:text-white text-sm">นโยบาย</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Product Detail Drawer */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-black/30 z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-white z-50 shadow-2xl overflow-y-auto"
            >
              <div className="sticky top-0 bg-white/90 backdrop-blur-sm z-10 flex items-center justify-between p-4 border-b border-stone-100">
                <h3 className="font-serif text-lg text-stone-900">รายละเอียดสินค้า</h3>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="p-2 hover:bg-stone-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-stone-500" />
                </button>
              </div>

              <div className="p-6">
                {/* Product Image */}
                <div className="aspect-square rounded-2xl overflow-hidden mb-6">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Info */}
                <p className="text-sm text-[#C4A77D] tracking-wide mb-2">
                  {getCategoryName(selectedProduct.category)}
                </p>
                <h2 className="font-serif text-2xl text-stone-900 mb-2">{selectedProduct.name}</h2>
                <p className="font-serif text-2xl text-[#C4A77D] mb-4">{formatPrice(selectedProduct.price)}</p>

                {/* Story */}
                <p className="text-stone-600 leading-relaxed mb-6">{selectedProduct.story}</p>

                {/* Specifications */}
                <div className="bg-stone-50 rounded-xl p-4 mb-6">
                  <h4 className="font-medium text-stone-900 mb-3">รายละเอียด</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-stone-500">วัสดุ</span>
                      <span className="text-stone-700">{selectedProduct.material}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">ขนาด</span>
                      <span className="text-stone-700">{selectedProduct.dimensions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">ประเภท</span>
                      <span className="text-stone-700">{getCategoryName(selectedProduct.category)}</span>
                    </div>
                  </div>
                </div>

                {/* Colors */}
                <div className="mb-6">
                  <h4 className="font-medium text-stone-900 mb-3">สีที่เลือกได้</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.colors.map((color, i) => (
                      <button
                        key={i}
                        className="px-4 py-2 border border-stone-200 rounded-full text-sm hover:border-[#C4A77D] hover:text-[#C4A77D] transition-colors"
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={() => {
                    addToCart(selectedProduct)
                    setSelectedProduct(null)
                  }}
                  className="w-full bg-stone-900 text-white py-4 rounded-full flex items-center justify-center gap-2 hover:bg-stone-800 transition-colors"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>เพิ่มลงตะกร้า</span>
                </button>

                {/* Ask about product */}
                <button
                  onClick={() => {
                    setSelectedProduct(null)
                    setIsChatOpen(true)
                    setTimeout(() => {
                      const askMessage: ChatMessage = {
                        id: Date.now().toString(),
                        type: 'user',
                        content: `อยากรู้เพิ่มเติมเกี่ยวกับ ${selectedProduct.name}`,
                        timestamp: new Date()
                      }
                      setChatMessages(prev => [...prev, askMessage])
                    }, 300)
                  }}
                  className="w-full mt-3 border border-stone-200 text-stone-700 py-4 rounded-full flex items-center justify-center gap-2 hover:border-[#C4A77D] hover:text-[#C4A77D] transition-colors"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>ถามเกี่ยวกับสินค้านี้</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/30 z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-stone-100">
                <h3 className="font-serif text-lg text-stone-900">ตะกร้าสินค้า</h3>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-stone-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-stone-500" />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-4">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <ShoppingBag className="w-16 h-16 text-stone-200 mb-4" />
                    <p className="text-stone-500 mb-2">ตะกร้าของคุณว่างเปล่า</p>
                    <p className="text-sm text-stone-400">เริ่มเลือกซื้อสินค้ากันเถอะ!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <motion.div
                        key={`${item.id}-${item.selectedColor}`}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        className="flex gap-4 bg-stone-50 rounded-xl p-3"
                      >
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-stone-900 truncate">{item.name}</h4>
                          <p className="text-xs text-stone-500 mb-1">สี: {item.selectedColor}</p>
                          <p className="font-serif text-[#C4A77D]">{formatPrice(item.price)}</p>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.selectedColor, item.quantity - 1)}
                              className="w-7 h-7 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-200 transition-colors text-sm"
                            >
                              -
                            </button>
                            <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.selectedColor, item.quantity + 1)}
                              className="w-7 h-7 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-200 transition-colors text-sm"
                            >
                              +
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id, item.selectedColor)}
                              className="ml-auto text-xs text-stone-400 hover:text-red-500 transition-colors"
                            >
                              ลบ
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {cart.length > 0 && (
                <div className="border-t border-stone-100 p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-stone-500">ยอดรวม</span>
                    <span className="font-serif text-2xl text-stone-900">{formatPrice(cartTotal)}</span>
                  </div>

                  <button
                    onClick={() => {
                      setIsCartOpen(false)
                      setIsChatOpen(true)
                      const checkoutMessage: ChatMessage = {
                        id: Date.now().toString(),
                        type: 'user',
                        content: 'สั่งซื้อสินค้าในตะกร้า',
                        timestamp: new Date()
                      }
                      setChatMessages(prev => [...prev, checkoutMessage])
                    }}
                    className="w-full bg-stone-900 text-white py-4 rounded-full flex items-center justify-center gap-2 hover:bg-stone-800 transition-colors"
                  >
                    <CreditCard className="w-5 h-5" />
                    <span>ดำเนินการชำระเงิน</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsCartOpen(false)
                      setIsChatOpen(true)
                    }}
                    className="w-full border border-stone-200 text-stone-700 py-3 rounded-full flex items-center justify-center gap-2 hover:border-[#C4A77D] hover:text-[#C4A77D] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>ปรึกษา Personal Shopper</span>
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Chat Widget */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-24 sm:right-6 w-auto sm:w-96 h-[70vh] sm:h-[600px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden border border-stone-100"
          >
            {/* Chat Header */}
            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-stone-900 to-stone-800 text-white">
              <div className="w-10 h-10 bg-gradient-to-br from-[#C4A77D] to-[#8B8178] rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium">VELA Personal Shopper</h3>
                <p className="text-xs text-stone-300">ออนไลน์ • พร้อมให้บริการ</p>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatMessages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] ${
                      message.type === 'user'
                        ? 'bg-stone-900 text-white rounded-2xl rounded-br-sm'
                        : 'bg-stone-100 text-stone-800 rounded-2xl rounded-bl-sm'
                    } px-4 py-3`}
                  >
                    <p className="text-sm whitespace-pre-line">{message.content}</p>

                    {/* Product Cards in Chat */}
                    {message.products && message.products.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {message.products.map((product) => (
                          <div
                            key={product.id}
                            className="bg-white rounded-xl overflow-hidden shadow-sm border border-stone-100"
                          >
                            <div className="flex">
                              <div className="w-20 h-20 flex-shrink-0">
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1 p-2 min-w-0">
                                <h4 className="text-xs font-medium text-stone-900 truncate">{product.name}</h4>
                                <p className="text-xs text-stone-500">{product.material}</p>
                                <p className="text-sm font-serif text-[#C4A77D]">{formatPrice(product.price)}</p>
                              </div>
                            </div>
                            <div className="flex border-t border-stone-100">
                              <button
                                onClick={() => handleAddToCartFromChat(product)}
                                className="flex-1 py-2 text-xs text-[#C4A77D] hover:bg-stone-50 transition-colors font-medium"
                              >
                                เพิ่มลงตะกร้า
                              </button>
                              <button
                                onClick={() => {
                                  setSelectedProduct(product)
                                  setIsChatOpen(false)
                                }}
                                className="flex-1 py-2 text-xs text-stone-500 hover:bg-stone-50 transition-colors border-l border-stone-100"
                              >
                                ดูรายละเอียด
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <p className="text-[10px] opacity-50 mt-1">
                      {message.timestamp.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="px-4 py-2 border-t border-stone-100 overflow-x-auto">
              <div className="flex gap-2">
                {[
                  'กระเป๋าทำงาน',
                  'กระเป๋าเดินทาง',
                  'กระเป๋างานเลี้ยง',
                  'สินค้าแนะนำ'
                ].map((action) => (
                  <button
                    key={action}
                    onClick={() => {
                      setChatInput(action)
                      setTimeout(() => handleSendMessage(), 100)
                    }}
                    className="px-3 py-1.5 bg-stone-100 text-stone-600 text-xs rounded-full hover:bg-stone-200 transition-colors whitespace-nowrap"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-stone-100">
              <div className="flex items-center gap-2 bg-stone-100 rounded-full px-4 py-2">
                <input
                  ref={chatInputRef}
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="พิมพ์ข้อความ..."
                  className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-stone-400"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!chatInput.trim()}
                  className="w-8 h-8 bg-stone-900 text-white rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-stone-800 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsChatOpen(true)}
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-14 h-14 bg-gradient-to-br from-[#C4A77D] to-[#8B8178] text-white rounded-full shadow-lg flex items-center justify-center z-40 ${
          isChatOpen ? 'hidden' : ''
        }`}
      >
        <MessageSquare className="w-6 h-6" />
        {!isChatOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center">
            1
          </span>
        )}
      </motion.button>

      {/* Cart Button (Mobile) */}
      <AnimatePresence>
        {cart.length > 0 && !isCartOpen && (
          <motion.button
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            onClick={() => setIsCartOpen(true)}
            className="fixed bottom-4 left-4 sm:hidden bg-stone-900 text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-2 z-40"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>{cartCount} ชิ้น</span>
            <span className="font-serif">• {formatPrice(cartTotal)}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
