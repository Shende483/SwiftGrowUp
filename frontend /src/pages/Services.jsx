function Services() {
  return (
    <div className='max-w-7xl mx-auto py-20 px-6'>

      <h1 className='text-5xl font-bold text-blue-950'>
        Our Services
      </h1>

      <div className='grid md:grid-cols-2 gap-8 mt-16'>

        <div className='bg-white p-8 rounded-2xl shadow-lg'>
          <h2 className='text-2xl font-bold'>
            Village Delivery
          </h2>

          <p className='mt-4'>
            Fast kirana supply in villages.
          </p>
        </div>

        <div className='bg-white p-8 rounded-2xl shadow-lg'>
          <h2 className='text-2xl font-bold'>
            Wholesale Distribution
          </h2>

          <p className='mt-4'>
            Bulk FMCG product distribution.
          </p>
        </div>

      </div>
    </div>
  )
}

export default Services