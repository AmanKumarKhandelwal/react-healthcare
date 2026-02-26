const SectionHeading = ({ subtitle, title, alignment = 'center' }) => (
    <div className={`mb-12 ${alignment === 'center' ? 'text-center' : 'text-left'}`}>
        <span className="text-green-500 font-bold uppercase tracking-wider text-sm">{subtitle}</span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">{title}</h2>
    </div>
);


export default SectionHeading;