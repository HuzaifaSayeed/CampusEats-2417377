import MenuItemCard from './MenuItemCard.jsx'

function MenuList({ items, isOpen, onAdd }) {
  if (!items.length) {
    return <p className="muted">No menu items yet.</p>
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItemCard key={item.id} item={item} isOpen={isOpen} onAdd={onAdd} />
      ))}
    </div>
  )
}

export default MenuList