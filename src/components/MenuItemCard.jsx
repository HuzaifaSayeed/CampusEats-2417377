import { memo } from 'react'

function MenuItemCard({ item, isOpen = true, onAdd }) {
  return (
    <article className="card menu-item">
      {item.photoUrl ? (
        <img className="photo" src={item.photoUrl} alt={item.name} />
      ) : (
        <div className="thumb" aria-hidden="true">{item.name[0]}</div>
      )}
      <div className="menu-info">
        <h4 className="menu-title">{item.name}</h4>
        {item.description && <p className="muted">{item.description}</p>}
        <p className="price">RM {Number(item.price).toFixed(2)}</p>
      </div>
      <button
        type="button"
        className="btn btn-small"
        disabled={!isOpen || !item.available}
        onClick={() => onAdd(item)}
      >
        {!isOpen ? 'Closed' : item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}

export default memo(MenuItemCard)