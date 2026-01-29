export default function ProjectPreview({ title, description, link }) {
    return (
        <a href={link} className="block group">
            <div className="bg-white rounded-xl shadow-sm hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border border-gray-100">
                <div className="h-48 bg-gray-200 rounded-t-xl overflow-hidden">
                    {/* Placeholder Immagine con overlay Material */}
                    <div className="w-full h-full bg-gradient-to-br from-blue-400 to-indigo-600 opacity-80 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-6">
                    <h3 className="text-gray-800 text-xl font-bold uppercase tracking-wide">{title}</h3>
                    <p className="text-gray-500 mt-2 line-clamp-2">{description}</p>
                    <div className="mt-4 text-blue-600 font-bold uppercase text-sm tracking-widest">
                        Scopri di più
                    </div>
                </div>
            </div>
        </a>
    );
}