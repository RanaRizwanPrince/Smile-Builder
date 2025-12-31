import Countdown from './Countdown'
const Home = () => {
    return (
        <>
            <section className='header'>
                <div className="content">
                    <img src="https://ik.imagekit.io/evuf2rglq/smile-builder?updatedAt=1767206772740" className="img-fluid" />
                    <Countdown />
                    <p>Website designed & developed by <br /><a target='_rizwan' className='text-white' href="https://smiletechsolutions.tech/">Smile Tech Solutions</a></p>
                </div>
            </section>
        </>
    )
}
export default Home