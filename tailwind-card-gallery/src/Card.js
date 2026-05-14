function Card(props) {
    return (
        <div className="max-w-sm rounded overflow-hidden shadow-md bg-white  border-black-500">
            <img src={props.img} alt={props.title} className="w-full" />
            <div className="px-6 py-4">
                <div className="font-bold text-xl mb-2 text-red-600">{props.title}</div>
                <p className="text-gray-700 text-base text-zinc-900">
                    {props.description}
                </p>
            </div>
        </div>

    )

}

export default Card