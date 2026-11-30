
import { Link } from 'react-router-dom'
import { HiArrowUpRight } from 'react-icons/hi2'

const CategoryCard = ({
  title = 'New Collection',
  image,
  description = 'Explore our collection',
  to = '/shop',
}) => {
  return (
    <Link
      to={to}
      className="group block overflow-hidden bg-[#f8f5f0]"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={
            image ||
            'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80'
          }
          alt={title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
          <div>
            <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/80">
              LUNA COLLECTION
            </p>

            <h3 className="font-serif text-2xl">{title}</h3>

            <p className="mt-2 text-xs text-white/80">{description}</p>
          </div>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/70 transition group-hover:bg-white group-hover:text-[#49382e]">
            <HiArrowUpRight size={20} />
          </span>
        </div>
      </div>
    </Link>
  )
}

export default CategoryCard
