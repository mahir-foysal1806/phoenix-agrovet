import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import ProductCard from '../components/ProductCard'
const categories = ['All','Veterinary Medicines','Poultry Healthcare','Livestock Healthcare','Feed Supplements','Nutritional Products','Veterinary Pre-mix']
export default function Products({ products, onAdd }) {
  const [search,setSearch] = useState('')
  const [category,setCategory] = useState('All')
  const filtered = useMemo(()=>products.filter(p=>(category==='All'||p.category===category)&&(`${p.name} ${p.category} ${p.shortDescription||''}`).toLowerCase().includes(search.toLowerCase())),[products,search,category])
  return <main className="page-shell"><div className="container">
    <div className="page-hero"><span className="eyebrow">PHOENIX AGROVET CATALOGUE</span><h1>Veterinary Products & <em>Animal Healthcare.</em></h1><p>Explore veterinary medicines, poultry and livestock healthcare products, veterinary premixes and feed supplements from Phoenix Agrovet in Bangladesh.</p></div>
    <div className="catalog-toolbar"><label className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products, categories..."/></label><label className="filter-box"><SlidersHorizontal size={17}/><select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label></div>
    <div className="results-line">{filtered.length} product{filtered.length!==1?'s':''} found</div>
    {filtered.length ? <div className="product-grid">{filtered.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd}/>)}</div> : <div className="empty-products"><h3>No products found</h3><p>Try another search or category, or contact us for assistance.</p></div>}
  </div></main>
}
