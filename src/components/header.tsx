import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className='bg-header-color px-2 py-4'>
        <div className='max-w-container mx-auto w-full flex items-center justify-between'>
        <Link to={"/"} className='text-navlink-color text-[1.5rem]'>Reverie</Link>
        <nav className='flex gap-10 items-center'>
            <Link className='text-navlink-color' to={"/mission"}>Misson</Link>
            <Link className='text-navlink-color' to={"/issues"}>Issues</Link>
            <Link className='text-navlink-color' to={"/interviews"}>Interviews</Link>
        </nav>
        </div>
    </header>
  )
}

export default Header