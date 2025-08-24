export default function Input() {
    return (
        <div className="input-wrapper">
            <div className="input-icon-block">
                <svg className="input-img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                </svg>
            </div>
            <input type="search" className="input" placeholder="Search" required />
        </div>
    )
}