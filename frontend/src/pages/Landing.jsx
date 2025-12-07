import React, {useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import { checkAuth } from '../services/authCheck';

const Landing = () => {
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth(navigate);
  }, [navigate]);

  return (
    <div className="max-w-[1200px] mx-auto p-5 bg-white">
      <nav className="flex justify-between items-center py-5 border-b border-[#E5E7EB]">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-[#2563EB] rounded-full flex items-center justify-center text-white font-bold">T</div>
          <span className="text-[20px] font-bold text-[#1F2937]">TaskManager</span>
        </div>
        <div>
          <button
            className="text-[#2563EB] font-medium hover:text-[#1D4ED8] cursor-pointer transition"
            onClick={() => navigate('/auth?form=login')}
          >
            Log in
          </button>
        </div>
      </nav>

      <div className="flex flex-col md:flex-row justify-between items-center mt-[50px] gap-[40px]">
        <div className="flex-1">
          <h1 className="text-[56px] md:text-[48px] sm:text-[40px] font-black leading-tight mb-5 text-[#111827]">
            Simplify your life <br />with Task <span className="text-[#2563EB]">Manager.</span>
          </h1>
          <p className="text-[#6B7280] text-[16px] leading-relaxed mb-[30px] max-w-[550px]">
            At vero eos et accusamus et iusto odio dignissimos ducimus qui
            blanditiis praesentium voluptatum deleniti atque corrupti quos dolores
            et quas molestias excepturi sint occaecati cupiditate non provident,
            similique sunt in culpa qui.
          </p>
          <div className="flex flex-col sm:flex-row gap-[20px] mb-[40px]">
            <button
              className="bg-[#2563EB] text-white px-7 py-3.5 rounded-lg text-[16px] font-medium cursor-pointer hover:bg-[#1D4ED8] transition"
              onClick={() => navigate('/auth?form=register')}
            >
              Sign up
            </button>
          </div>
          <div className="mt-[30px]">
            <p className="text-[16px] font-medium mb-[15px] text-[#374151]">
              Over <span className="text-[#2563EB]">32k+</span> software businesses
            </p>
            <div className="flex gap-[30px] items-center text-[#9CA3AF] text-sm">
              <span>Trusted Worldwide</span>
              <span>99.9% Uptime</span>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>

        <div className="flex-1 flex justify-center relative">
          <div className="relative w-full h-[300px] bg-[#F3F4F6] rounded-lg flex items-center justify-center text-[#D1D5DB]">
            
            <img src='/home.png'/>
            <div className="absolute top-0 -right-10 w-[80px] h-[80px] bg-[url('./assets/decoration.svg')] bg-contain bg-no-repeat z-0"></div>
          </div>
        </div>
      </div>

      
      <div className="mt-[100px]">
        <h2 className="text-[32px] font-bold mb-10 text-center text-[#111827]">What our users say</h2>
        <div className="grid md:grid-cols-3 gap-[30px]">
          {[
            {
              name: "Amit Sharma",
              quote:
                "TaskManager changed how I manage my team's daily tasks. Super clean UI and blazing fast.",
            },
            {
              name: "Priya Verma",
              quote:
                "Absolutely love the simplicity and efficiency. I recommend it to everyone.",
            },
            {
              name: "Rohit Khanna",
              quote:
                "From messy to organized in a few clicks. Couldn't ask for more.",
            },
          ].map((t, idx) => (
            <div key={idx} className="bg-[#F9FAFB] shadow-sm border border-[#E5E7EB] p-6 rounded-lg">
              <p className="text-[#374151] italic mb-4">"{t.quote}"</p>
              <p className="text-[#2563EB] font-semibold">{t.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-[100px] py-[40px] border-t border-[#E5E7EB] text-center text-[#9CA3AF] text-sm">
        © {new Date().getFullYear()} TaskManager. All rights reserved.
      </footer>
    </div>
  );
};

export default Landing;
