import { useState } from "react";

import {
  ArrowRight,
  Lock,
  Eye,
  User,
} from "lucide-react";

import {
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";

import {
  collection,
  getDocs,
  getDoc,
  doc
} from "firebase/firestore";

import {
  auth,
  db
} from "../firebase/firebase";

export function Login() {

  // ==========================================
  // STATES
  // ==========================================

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPass, setShowPass] = 
    useState(false);
  // ==========================================
  // LOGIN FUNCTION
  // ==========================================

  const handleLogin =
    async (
      e: React.FormEvent
    ) => {

      e.preventDefault();

      try {

        // ==========================================
        // FIREBASE AUTH LOGIN
        // ==========================================

        const userCredential =
          await signInWithEmailAndPassword(

            auth,

            email,

            password

          );

        const firebaseUser =
          userCredential.user;


        
        // ==========================================
        // GET USERS FROM FIRESTORE
        // ==========================================

        const querySnapshot =
          await getDocs(

            collection(
              db,
              "users"
            )

          );

        let foundUser: any =
          null;

        querySnapshot.forEach(
          (document) => {

            const data =
              document.data();

            // MATCH EMAIL

            if (
              data.email ===
              firebaseUser.email
            ) {

              foundUser =
                data;

            }

          }
        );

        // ==========================================
        // ACCOUNT STATUS CHECK
        // ==========================================

        if (
          foundUser?.status !==
          "Active"
        ) {

          await signOut(auth);

          alert(
            "Account has been deactivated"
          );

          return;

        }
        
        // ==========================================
        // USER NOT FOUND
        // ==========================================

        if (!foundUser) {

          alert(
            "User data not found in Firestore"
          );

          return;

        }

        // ==========================================
        // STAFF ID NOT FOUND
        // ==========================================

        if (
          !foundUser.staffId
        ) {

          alert(
            "This user does not have a staff ID in Firestore"
          );

          return;

        }

        // ==========================================
        // ACCOUNT STATUS CHECK
        // ==========================================

        if (
          foundUser.status !== "Active"
        ) {

          alert(
            "Your account has been deactivated"
          );

          return;

        }
        // ==========================================
        // SAVE USER DATA
        // ==========================================

        localStorage.setItem(

          "staffID",

          foundUser.staffId

        );

        localStorage.setItem(

          "userEmail",

          foundUser.email || ""

        );

        localStorage.setItem(

          "isAdmin",

          foundUser.isAdmin
            ? "true"
            : "false"

        );

        console.log(
          "LOGIN SUCCESS"
        );

        console.log(
          "STAFF ID:",
          foundUser.staffId
        );

        // ==========================================
        // REDIRECT
        // ==========================================

        if (
          foundUser.isAdmin
        ) {

          window.location.href =
            "/admin";

        }

        else {

          window.location.href =
            "/dashboard";

        }

      }

      catch (error: any) {

        console.log(error);

        alert(
          "Invalid email or password"
        );

      }

    };

    function PawLogo({ size = 20 }: { size?: number }) {
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
          <ellipse cx="9" cy="4.5" rx="2.1" ry="2.6" />
          <ellipse cx="15" cy="4.5" rx="2.1" ry="2.6" />
          <ellipse cx="5.2" cy="9.2" rx="2.1" ry="2.6" />
          <ellipse cx="18.8" cy="9.2" rx="2.1" ry="2.6" />
          <path d="M12 9.5c-3.8 0-6.5 2.8-6.5 5.8 0 2.2 1.5 4.8 3.2 5.4.9.3 2 .5 3.3.5s2.4-.2 3.3-.5c1.7-.6 3.2-3.2 3.2-5.4 0-3-2.7-5.8-6.5-5.8z" />
        </svg>
      );
    }

    const HEADING = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

    function SavannaScene({ className }: { className?: string }) {
      return (
        <svg
          viewBox="0 0 1440 180"
          fill="currentColor"
          className={className}
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
        >
          {/* Ground */}
          <rect x="0" y="173" width="1440" height="7" />

          {/* Grass tufts */}
          {[35, 170, 255, 440, 535, 625, 805, 915, 1025, 1140, 1260, 1395].map((x, i) => (
            <g key={i} transform={`translate(${x}, 173)`}>
              <path d="M0,0 L-4,-17 L-1,-11 L2,-21 L5,-11 L8,-17 L4,0" />
              <path d="M-9,0 L-13,-13 L-10,-18 L-7,-13 L-9,0" />
              <path d="M11,0 L14,-12 L17,-17 L20,-12 L15,0" />
            </g>
          ))}

          {/* Acacia tree — far left (x=82) */}
          <g transform="translate(82, 173)">
            <rect x="-5" y="-72" width="10" height="72" rx="3" />
            <ellipse cx="0" cy="-78" rx="50" ry="14" />
            <ellipse cx="-20" cy="-69" rx="30" ry="11" />
            <ellipse cx="20" cy="-69" rx="30" ry="11" />
            <ellipse cx="0" cy="-87" rx="37" ry="10" />
          </g>

          {/* Giraffe (x=360) */}
          <g transform="translate(355, 173)">
            {/* Legs */}
            <rect x="-27" y="-53" width="9" height="53" rx="3" />
            <rect x="-15" y="-51" width="9" height="51" rx="3" />
            <rect x="10" y="-53" width="9" height="53" rx="3" />
            <rect x="22" y="-51" width="9" height="51" rx="3" />
            {/* Body */}
            <ellipse cx="3" cy="-59" rx="35" ry="21" />
            {/* Neck */}
            <path d="M-10,-74 L-23,-155 L-11,-157 L0,-76 Z" />
            {/* Head */}
            <ellipse cx="-20" cy="-163" rx="13" ry="8" />
            {/* Ear */}
            <ellipse cx="-29" cy="-168" rx="5" ry="7" />
            {/* Ossicones */}
            <rect x="-25" y="-177" width="3" height="12" rx="2" />
            <rect x="-17" y="-176" width="3" height="11" rx="2" />
            {/* Mane dots along neck */}
            {[-92, -104, -116, -128, -140, -152].map((y) => (
              <circle key={y} cx="-15" cy={y} r="2.2" />
            ))}
            {/* Tail */}
            <path d="M38,-46 Q50,-30 47,-12" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="46" cy="-9" r="4" />
          </g>

          {/* Elephant (x=650) */}
          <g transform="translate(645, 173)">
            {/* Legs */}
            <rect x="-44" y="-50" width="19" height="50" rx="7" />
            <rect x="-21" y="-47" width="19" height="47" rx="7" />
            <rect x="13" y="-47" width="19" height="47" rx="7" />
            <rect x="36" y="-50" width="19" height="50" rx="7" />
            {/* Body */}
            <ellipse cx="4" cy="-60" rx="62" ry="40" />
            {/* Head */}
            <ellipse cx="-50" cy="-76" rx="33" ry="29" />
            {/* Ear */}
            <ellipse cx="-70" cy="-70" rx="20" ry="27" />
            {/* Trunk */}
            <path d="M-68,-50 Q-90,-26 -85,-6 Q-83,2 -77,2 Q-71,2 -73,-6 Q-75,-24 -58,-48" />
            {/* Tusk */}
            <path d="M-60,-58 Q-79,-46 -75,-29" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
            {/* Tail */}
            <path d="M66,-54 Q76,-40 74,-23" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="73" cy="-20" r="4" />
          </g>

          {/* Acacia tree — centre (x=762) */}
          <g transform="translate(762, 173)">
            <rect x="-4" y="-60" width="8" height="60" rx="2" />
            <ellipse cx="0" cy="-65" rx="40" ry="12" />
            <ellipse cx="-15" cy="-57" rx="24" ry="10" />
            <ellipse cx="15" cy="-57" rx="24" ry="10" />
            <ellipse cx="0" cy="-72" rx="30" ry="8" />
          </g>

          {/* Zebra / horse silhouette (x=1105) — smaller animal */}
          <g transform="translate(1105, 173)">
            <rect x="-16" y="-40" width="8" height="40" rx="2" />
            <rect x="-5" y="-38" width="8" height="38" rx="2" />
            <rect x="13" y="-38" width="8" height="38" rx="2" />
            <rect x="24" y="-40" width="8" height="40" rx="2" />
            <ellipse cx="8" cy="-44" rx="30" ry="17" />
            {/* Neck */}
            <path d="M-8,-54 L-16,-82 L-7,-84 L-1,-56 Z" />
            {/* Head */}
            <ellipse cx="-14" cy="-88" rx="11" ry="8" />
            {/* Ear */}
            <ellipse cx="-21" cy="-94" rx="4" ry="6" />
            {/* Tail */}
            <path d="M38,-40 Q47,-28 45,-14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="44" cy="-11" r="3.5" />
          </g>

          {/* Flying birds */}
          {[[1020, 48], [1048, 36], [1065, 54], [1092, 41]].map(([bx, by], i) => (
            <g key={i} transform={`translate(${bx}, ${by})`}>
              <path d="M0,0 Q5,-6 10,0" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            </g>
          ))}

          {/* Acacia tree — right (x=1318) */}
          <g transform="translate(1318, 173)">
            <rect x="-5" y="-70" width="9" height="70" rx="3" />
            <ellipse cx="0" cy="-76" rx="46" ry="13" />
            <ellipse cx="-17" cy="-67" rx="27" ry="11" />
            <ellipse cx="17" cy="-67" rx="27" ry="11" />
            <ellipse cx="0" cy="-84" rx="34" ry="9" />
          </g>
        </svg>
      );
    }

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col flex-1 relative overflow-hidden bg-[#060e1c]">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: "linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(to right, #3b82f6 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-600/20 rounded-full blur-[80px]" />


        <div className="relative z-10 p-10 flex flex-col h-full">
          <button onClick={() => window.location.href = "/"} className="flex items-center gap-2 text-slate-400 hover:text-white text-sm transition-colors w-fit">
            <ArrowRight size={15} className="rotate-180" />
            Back to Home
          </button>


          <div className="flex-1 flex flex-col items-center justify-center text-center px-10">
            <div className="w-full h-36 mb-6">
              <SavannaScene className="w-full h-full text-[#1a3a6b]" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4" style={HEADING}>ZooCast Monitoring Portal</h2>
            <p className="text-slate-400 leading-relaxed max-w-xs text-sm">
              Real-time habitat intelligence for modern zoological management.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3 w-full max-w-xs">
              {[["5", "Sensor Types"], ["6", "Animal Zones"], ["24/7", "Uptime"]].map(([v, l]) => (
                <div key={l} className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-3">
                  <div className="text-white font-bold text-xl" style={HEADING}>{v}</div>
                  <div className="text-slate-400 text-xs mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>


      {/* Right form */}
      <div className="w-full lg:w-[440px] flex flex-col justify-center p-8 lg:p-12 bg-white">
        <button onClick={() => window.location.href = "/"} className="lg:hidden flex items-center gap-2 text-slate-400 hover:text-slate-600 text-sm mb-8 w-fit">
          <ArrowRight size={15} className="rotate-180" />
          Back
        </button>


        <div className="flex items-center gap-2.5 mb-10">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <PawLogo size={18} />
          </div>
          <span className="font-bold text-slate-900 text-xl" style={HEADING}>ZooCast</span>
        </div>


        <h1 className="text-3xl font-bold text-slate-900 mb-2" style={HEADING}>Welcome back</h1>
        <p className="text-slate-400 mb-8 text-sm">Sign in to access the monitoring dashboard</p>


        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
            <div className="relative">
              <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. Stuff@zoocast.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 placeholder:text-slate-300"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
            <div className="relative">
              <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 placeholder:text-slate-300"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <Eye size={15} />
              </button>
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all shadow-sm shadow-blue-200 flex items-center justify-center gap-2 hover:-translate-y-0.5"
          >
            <Lock size={15} />
            Sign In
          </button>
        </form>


        <p className="text-slate-400 text-xs text-center mt-8 leading-relaxed">
          Authorized zoo staff only.<br />
           ZooCast — Smart Environmental Monitoring System
        </p>
      </div>
    </div>
  );


}