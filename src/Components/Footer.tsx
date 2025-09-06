import { Link } from 'react-router-dom';
import logo from '../../public/assets/logo.webp'

export default function Footer() {
    return (
        <footer className="bg-gradient-to-r from-teal-800 to-teal-600 text-white py-10 px-4">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

                <div>
                    <div className="mb-4">
                        <img src={logo} alt="Logo" className="w-[80px] h-auto" />
                    </div>
                    <p className="text-[12px] text-gray-200 font-poppins">
                        eMedi.lk is transforming how
                        small clinics operate in Sri Lanka by replacing outdated traditional systems with advanced digital solutions.
                    </p>
                </div>

                <div>
                    <h4 className="font-semibold font-poppins text-teal-400 mb-3">Get Help</h4>
                    <ul className="space-y-2 text-sm font-poppins text-gray-100">
                        <li className='hover:text-gray-300 cursor-pointer'><Link to="/home/process/emedilk/contactus">Contact Us</Link></li>
                        <li className='hover:text-gray-300 cursor-pointer'><Link to="/home/process/emedilk/latestarticles">Latest Articles</Link></li>
                        <li className='hover:text-gray-300 cursor-pointer'><Link to="/home/process/emedilk/faq">FAQ</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold font-poppins text-teal-400 mb-3">About Us</h4>
                    <ul className="space-y-2 text-sm font-poppins text-gray-100">
                        <li className='hover:text-gray-300 cursor-pointer'><Link to="/home/process/emedilk/privacypolicy">Privacy Policy</Link></li>
                        <li className='hover:text-gray-300 cursor-pointer'><Link to="/home/process/emedilk/terms&conditions">Terms & Conditions</Link></li>
                        <li className='hover:text-gray-300 cursor-pointer'><Link to="/home/process/emedilk/trademark">Trade Mark</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold font-poppins text-teal-400 mb-3">Contact Us</h4>
                    <ul className="text-sm font-poppins text-gray-100 space-y-2 ">
                        <li className='hover:text-gray-300 cursor-pointer'>Address: 10500 Padukka,<br />Colombo, Sri Lanka
                        </li>
                        <li className='hover:text-gray-300 cursor-pointer'>Tel: +94 71 672 7237</li>
                        <li className='hover:text-gray-300 cursor-pointer'>Mail: supportlims@gmail.com</li>
                    </ul>
                </div>
            </div>

            <div className="mt-10 border-t border-gradient-to-r from-teal-500 to-primary  text-gray-300 font-poppins border-primary pt-4 text-center text-sm ">
                © {new Date().getFullYear()} E-Medilk. All rights reserved.
            </div>
        </footer>
    );
}
