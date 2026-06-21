function ProductCard({ title, image, description }) {
return ( <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2">

```
  <img
    src={image}
    alt={title}
    className="w-full h-56 object-cover"
  />

  <div className="p-6">
    <h3 className="text-2xl font-bold text-gray-900">
      {title}
    </h3>

    <p className="text-gray-600 mt-3">
      {description}
    </p>

    <button className="mt-5 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-medium">
      View Products
    </button>
  </div>
</div>
```

)
}

export default ProductCard
