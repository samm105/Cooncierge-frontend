import React, { useState } from "react";

export default function SignIn() {
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  // Handle OTP input change
  const handleOtpChange = (value, index) => {
    if (/^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto-focus next field
      if (value && index < otp.length - 1) {
        document.getElementById(`otp-input-${index + 1}`).focus();
      }
    }
  };
  return (
    <div className="fixed inset-0 overflow-hidden bg-[#E8F5F1] flex items-center justify-center">
      <div className="absolute top-[-20px] left-0 w-full overflow-hidden">
        {/* Vector 1 (top layer) */}
        <img
          src="/login/vectors/Vector 1.svg"
          alt="vector1"
          className="w-full h-auto relative z-30"
        />

        {/* Vector 2 (a bit below Vector 1) */}
        <img
          src="/login/vectors/Vector 2.svg"
          alt="vector2"
          className="w-full h-auto mt-[-370px] opacity-50 relative z-20"
        />

        {/* Vector 3 (further below Vector 2) */}
        <img
          src="/login/vectors/Vector 3.svg"
          alt="vector3"
          className="w-full h-auto mt-[-410px] opacity-40 relative z-10"
        />
      </div>

      <div className="absolute right-0 bottom-[-30px] w-[520px] h-[360px] overflow-hidden">
        {/* Vector 4 (darkest, closest to right edge) */}
        <img
          src="/login/vectors/Vector 4.svg"
          alt="vector4"
          className="absolute bottom-0 right-0 w-[520px] h-auto z-30 mr-[-120px]"
        />

        {/* Vector 5 (slightly left, lighter) */}
        <img
          src="/login/vectors/Vector 5.svg"
          alt="vector5"
          className="absolute bottom-0 right-0 w-[520px] h-auto mr-[-100px] opacity-50 z-20"
        />

        {/* Vector 6 (furthest left, lightest) */}
        <img
          src="/login/vectors/Vector 6.svg"
          alt="vector6"
          className="absolute bottom-0 right-0 w-[520px] h-auto mr-[-80px] opacity-40 z-10"
        />
      </div>

      {/* Background illustrations */}
      <img
        src="/login/wallet.png"
        alt="Wallet"
        className="absolute top-10 left-[180px] w-[400px] rotate-[-5deg] "
      />
      <img
        src="/login/booking.png"
        alt="Booking"
        className="absolute bottom-6 left-30 w-[492px] rotate-[-6deg] "
      />
      <img
        src="/login/world.png"
        alt="World"
        className="absolute -top-5 right-[40%] w-[332px] rotate-[5deg] "
      />
      <img
        src="/login/traveller.png"
        alt="Traveler"
        className="absolute -bottom-1 right-[30 %] w-[320px] "
      />
      <img
        src="/login/group.png"
        alt="Group"
        className="absolute mt-100 ml-305 w-[480.47px] h-[500.29px] -translate-y-1/2 "
      />

      {/* Sign-in box */}
      <div className="relative z-10 bg-white rounded-2xl shadow-lg px-6 py-6 w-[400px]">
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <img src="/cooncierge-logo.jpg" alt="Cooncierge" className="w-60" />
        </div>

        {!showOtp ? (
          <>
            <h2 className="text-xl font-bold text-center mb-6">Welcome</h2>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setShowOtp(true);
              }}
            >
              <div className="mt-[-10px]">
                <label className="block text-sm text-left font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter Email"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-400 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-left font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter Password"
                  className="w-full border border-gray-300 rounded-md px-3 mb-2 py-2 focus:ring-2 focus:ring-green-400 focus:outline-none"
                  required
                />
                <div>
                  <form className="flex items-center gap-2 mt-1 mb-1">
                    <input
                      type="checkbox"
                      className="accent-green-700 cursor-pointer w-4 h-4 rounded-xl"
                    />
                    <label>Remember Me</label>
                  </form>
                  <div className="flex justify-end mt-[-30px]">
                    <button className="text-right text-green-800 px-2 py-1 underline text-sm hover:text-blue-800">
                      Forgot Password?
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-green-800 text-white py-2 rounded-md font-medium hover:bg-green-800 transition"
              >
                Sign in
              </button>
            </form>
          </>
        ) : (
          <>
            <h2 className="text-xl font-bold text-center mb-6">
              Please Enter OTP
            </h2>
            <div className="flex justify-center gap-3 mb-6">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-input-${index}`}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleOtpChange(e.target.value, index)}
                  className="w-12 h-12 border border-gray-300 rounded-md text-center text-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
                />
              ))}
            </div>
            <div>
              <p className="text-sm text-center text-blue-600 mb-4 mt-[-10px]">
                OTP has been sent to your email.
              </p>
            </div>
            <button
              onClick={() => alert("OTP Submitted: " + otp.join(""))}
              className="w-full bg-green-700 text-white py-2 rounded-md font-medium hover:bg-green-800 transition"
            >
              Verify OTP
            </button>
            <div className="flex justify-end mt-4 ">
              <button className=" text-blue-400 px-2 py-1 underline text-sm hover:text-blue-700">
                Resend OTP
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
