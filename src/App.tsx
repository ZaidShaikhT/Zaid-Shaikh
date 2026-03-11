import React, { useState } from 'react';
import { 
  ChevronLeft, 
  School, 
  ArrowRight, 
  HelpCircle, 
  Plus, 
  Users, 
  Calendar, 
  FileText, 
  Search, 
  Check, 
  Share2,
  LogOut,
  ChevronRight,
  Filter,
  MoreVertical
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen, Standard, Stream, Student, AttendanceRecord } from './types';

// --- Mock Data ---
const MOCK_CLASSES = [
  { id: '1', name: 'Class 10-A', students: 42, standard: '10' },
  { id: '2', name: 'Class 12-Science', students: 35, standard: '12', stream: 'Science' },
  { id: '3', name: 'Class 8-B', students: 38, standard: '8' },
];

const MOCK_STUDENTS: Student[] = [
  { id: 'S1', name: 'Rahul Sharma', standard: '10', subjects: ['Math', 'Science', 'English'] },
  { id: 'S2', name: 'Priya Patel', standard: '10', subjects: ['Math', 'Science', 'English'] },
  { id: 'S3', name: 'Amit Kumar', standard: '12', stream: 'Science', subjects: ['Physics', 'Chemistry', 'Math', 'English'] },
  { id: 'S4', name: 'Sneha Gupta', standard: '12', stream: 'Science', subjects: ['Physics', 'Chemistry', 'Biology', 'English'] },
];

// --- Components ---

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '', 
  disabled = false,
  type = 'button'
}: { 
  children: React.ReactNode; 
  onClick?: () => void; 
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'; 
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
}) => {
  const baseStyles = "flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 cursor-pointer";
  const variants = {
    primary: "bg-[#2151ed] text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700",
    secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200",
    outline: "border-2 border-slate-200 text-slate-700 hover:bg-slate-50",
    ghost: "text-slate-600 hover:bg-slate-100"
  };

  return (
    <button 
      type={type}
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

const Input = ({ label, placeholder, type = 'text', value, onChange, icon: Icon, required }: any) => (
  <div className="flex flex-col gap-1.5 w-full">
    {label && (
      <label className="text-sm font-semibold text-slate-700 ml-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
    )}
    <div className="relative">
      {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 size-5" />}
      <input 
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`w-full h-14 bg-white border border-slate-200 rounded-xl px-4 ${Icon ? 'pl-12' : ''} focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-900`}
      />
    </div>
  </div>
);

const Chip = ({ label, selected, onClick, disabled }: any) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
      selected 
        ? 'bg-blue-600 text-white shadow-md' 
        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
    } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
  >
    {label}
  </button>
);

export default function App() {
  const [screen, setScreen] = useState<Screen>('LOGIN');
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [selectedClassFilter, setSelectedClassFilter] = useState<string | null>(null);
  const [showAlternateNumbers, setShowAlternateNumbers] = useState(false);
  const [newStudent, setNewStudent] = useState<Partial<Student>>({
    standard: '1',
    subjects: []
  });

  // Navigation Helper
  const navigate = (to: Screen) => setScreen(to);

  // --- Screen Handlers ---

  const handleLogin = () => {
    if (mobileNumber.length >= 10) navigate('OTP');
  };

  const handleOtpSubmit = () => {
    if (otp.every(v => v !== '')) navigate('DASHBOARD');
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('SUCCESS');
  };

  // --- Renderers ---

  const renderLogin = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-screen px-6 py-12 bg-[#f6f6f8]"
    >
      <div className="w-full max-w-md flex flex-col items-center">
        <div className="size-20 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-8">
          <School size={48} strokeWidth={1.5} />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4 text-center">Teacher Portal</h1>
        <p className="text-slate-500 text-center mb-10 leading-relaxed">
          Enter your mobile number to access your classroom dashboard and manage your students.
        </p>

        <div className="w-full space-y-6">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700 ml-1">Mobile Number</label>
            <div className="flex gap-3">
              <div className="w-24 h-14 bg-white border border-slate-200 rounded-xl flex items-center justify-center gap-2 px-3">
                <span className="text-slate-900 font-medium">+91</span>
                <ChevronRight size={16} className="rotate-90 text-slate-400" />
              </div>
              <input 
                type="tel"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                placeholder="000 000 0000"
                className="flex-1 h-14 bg-white border border-slate-200 rounded-xl px-4 focus:ring-2 focus:ring-blue-500 outline-none text-lg tracking-wider"
              />
            </div>
          </div>

          <Button onClick={handleLogin} disabled={mobileNumber.length < 10} className="w-full">
            Get OTP <ArrowRight size={20} />
          </Button>

          <button className="w-full flex items-center justify-center gap-2 text-blue-600 font-semibold text-sm cursor-pointer">
            <HelpCircle size={18} /> Need help?
          </button>
        </div>

        <div className="mt-auto pt-12 text-center">
          <p className="text-xs text-slate-400">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </motion.div>
  );

  const renderOTP = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col items-center min-h-screen px-6 py-12 bg-white"
    >
      <div className="w-full max-w-md">
        <button onClick={() => navigate('LOGIN')} className="mb-8 p-2 -ml-2 text-slate-600 cursor-pointer">
          <ChevronLeft size={24} />
        </button>
        
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Verify Phone</h1>
        <p className="text-slate-500 mb-10">
          We've sent a 4-digit code to <span className="text-slate-900 font-semibold">+91 {mobileNumber}</span>
        </p>

        <div className="flex justify-between gap-4 mb-10">
          {otp.map((digit, idx) => (
            <input
              key={idx}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => {
                const newOtp = [...otp];
                newOtp[idx] = e.target.value.replace(/\D/g, '');
                setOtp(newOtp);
                if (e.target.value && idx < 3) {
                  const nextInput = (e.target as HTMLInputElement).nextElementSibling as HTMLInputElement;
                  nextInput?.focus();
                }
              }}
              className="w-16 h-16 bg-slate-50 border border-slate-200 rounded-2xl text-center text-2xl font-bold focus:ring-2 focus:ring-blue-500 outline-none"
            />
          ))}
        </div>

        <Button onClick={handleOtpSubmit} disabled={otp.some(v => !v)} className="w-full mb-6">
          Verify & Continue
        </Button>

        <div className="text-center">
          <p className="text-slate-500 text-sm">
            Didn't receive code? <button className="text-blue-600 font-semibold cursor-pointer">Resend in 0:45</button>
          </p>
        </div>
      </div>
    </motion.div>
  );

  const renderDashboard = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#f8fafc] pb-24"
    >
      {/* Header */}
      <header className="bg-white px-6 py-6 border-b border-slate-100 sticky top-0 z-10">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-slate-500 text-sm">Welcome back,</p>
            <h2 className="text-xl font-bold text-slate-900">Prof. Zaid Shaikh</h2>
          </div>
          <button onClick={() => navigate('LOGIN')} className="size-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 cursor-pointer">
            <LogOut size={20} />
          </button>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <Chip label="All Classes" selected={!selectedClassFilter} onClick={() => setSelectedClassFilter(null)} />
          <Chip label="Standard 1-10" selected={selectedClassFilter === 'school'} onClick={() => setSelectedClassFilter('school')} />
          <Chip label="College (11-12)" selected={selectedClassFilter === 'college'} onClick={() => setSelectedClassFilter('college')} />
        </div>
      </header>

      {/* Stats */}
      <div className="px-6 py-6 grid grid-cols-2 gap-4">
        <div className="bg-blue-600 p-4 rounded-2xl text-white shadow-lg shadow-blue-200">
          <Users className="mb-2 opacity-80" size={20} />
          <p className="text-xs opacity-80">Total Students</p>
          <p className="text-2xl font-bold">115</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
          <Calendar className="mb-2 text-blue-600" size={20} />
          <p className="text-xs text-slate-500">Attendance Today</p>
          <p className="text-2xl font-bold text-slate-900">92%</p>
        </div>
      </div>

      {/* Classes List */}
      <div className="px-6 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-slate-900">Your Assigned Classes</h3>
          <button className="text-blue-600 text-sm font-semibold cursor-pointer">View All</button>
        </div>

        {MOCK_CLASSES
          .filter(cls => {
            if (selectedClassFilter === 'school') return parseInt(cls.standard) <= 10;
            if (selectedClassFilter === 'college') return parseInt(cls.standard) >= 11;
            return true;
          })
          .map((cls) => (
          <motion.div 
            key={cls.id}
            whileTap={{ scale: 0.98 }}
            className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="size-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-bold">
                {cls.standard}
              </div>
              <div>
                <h4 className="font-bold text-slate-900">{cls.name}</h4>
                <p className="text-xs text-slate-500">{cls.students} Students • {cls.stream || 'General'}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => navigate('ATTENDANCE')}
                className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-blue-600 cursor-pointer"
              >
                <Calendar size={18} />
              </button>
              <button 
                onClick={() => navigate('GRADING')}
                className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-blue-600 cursor-pointer"
              >
                <FileText size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={() => navigate('ADD_STUDENT')}
        className="fixed bottom-24 right-6 size-14 bg-blue-600 text-white rounded-full shadow-xl flex items-center justify-center active:scale-90 transition-transform cursor-pointer z-30"
      >
        <Plus size={28} />
      </button>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-8 py-4 flex justify-between items-center z-20">
        <button className="flex flex-col items-center gap-1 text-blue-600 cursor-pointer">
          <School size={24} />
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button onClick={() => navigate('ATTENDANCE')} className="flex flex-col items-center gap-1 text-slate-400 cursor-pointer">
          <Calendar size={24} />
          <span className="text-[10px] font-medium">Attendance</span>
        </button>
        <button onClick={() => navigate('GRADING')} className="flex flex-col items-center gap-1 text-slate-400 cursor-pointer">
          <FileText size={24} />
          <span className="text-[10px] font-medium">Grades</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 cursor-pointer">
          <Users size={24} />
          <span className="text-[10px] font-medium">Students</span>
        </button>
      </nav>
    </motion.div>
  );

  const renderAddStudent = () => {
    const isCollege = parseInt(newStudent.standard || '0') >= 11;
    
    const scienceCompulsory = ['Physics', 'Chemistry', 'English'];
    const sciencePrimary = ['Math', 'Biology'];
    const scienceElectives = ['CS', 'IP', 'PE', 'Economics', 'Psychology', 'Engineering Graphics', 'Biotechnology', 'Fine Arts', 'Env. Science'];
    
    const commerceCompulsory = ['Accountancy', 'Business Studies', 'Economics', 'English'];
    const commerceElectives = ['Math', 'IP/CS', 'PE', 'Entrepreneurship'];

    const toggleSubject = (subject: string) => {
      const current = newStudent.subjects || [];
      if (current.includes(subject)) {
        setNewStudent({ ...newStudent, subjects: current.filter(s => s !== subject) });
      } else {
        setNewStudent({ ...newStudent, subjects: [...current, subject] });
      }
    };

    return (
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="min-h-screen bg-white pb-12"
      >
        <header className="px-6 py-6 flex items-center gap-4 border-b border-slate-100 sticky top-0 bg-white z-10">
          <button onClick={() => navigate('DASHBOARD')} className="p-2 -ml-2 text-slate-600 cursor-pointer">
            <ChevronLeft size={24} />
          </button>
          <h2 className="text-xl font-bold text-slate-900">Add New Student</h2>
        </header>

        <form onSubmit={handleAddStudent} className="px-6 py-8 space-y-8">
          {/* Basic Details */}
          <section className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Basic Information</h3>
            <Input label="Full Name" placeholder="Enter student's full name" required />
            <Input label="Date of Birth" type="date" required />
          </section>

          {/* Parent Contact Info */}
          <section className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Parent Contact Info</h3>
            <Input label="Primary Parent Mobile" type="tel" placeholder="000 000 0000" required />
            
            <AnimatePresence>
              {showAlternateNumbers ? (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4 overflow-hidden"
                >
                  <Input label="Alternate Mobile 1" type="tel" placeholder="000 000 0000" />
                  <Input label="Alternate Mobile 2" type="tel" placeholder="000 000 0000" />
                </motion.div>
              ) : (
                <button 
                  type="button"
                  onClick={() => setShowAlternateNumbers(true)}
                  className="flex items-center gap-2 text-blue-600 font-semibold text-sm cursor-pointer hover:text-blue-700 transition-colors ml-1"
                >
                  <Plus size={16} /> Add Alternate Number
                </button>
              )}
            </AnimatePresence>
          </section>

          {/* Academic Details */}
          <section className="space-y-6">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Academic Details</h3>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-slate-700 ml-1">Standard / Grade</label>
              <select 
                value={newStudent.standard}
                onChange={(e) => setNewStudent({ ...newStudent, standard: e.target.value as Standard, stream: undefined, subjects: [] })}
                className="w-full h-14 bg-white border border-slate-200 rounded-xl px-4 focus:ring-2 focus:ring-blue-500 outline-none text-slate-900"
              >
                {[...Array(12)].map((_, i) => (
                  <option key={i} value={String(i + 1)}>{i + 1}{i + 1 >= 11 ? 'th (College)' : i + 1 === 1 ? 'st' : i + 1 === 2 ? 'nd' : i + 1 === 3 ? 'rd' : 'th'}</option>
                ))}
              </select>
            </div>

            {isCollege && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-6"
              >
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Stream</label>
                  <select 
                    value={newStudent.stream}
                    onChange={(e) => setNewStudent({ ...newStudent, stream: e.target.value as Stream, subjects: [] })}
                    className="w-full h-14 bg-white border border-slate-200 rounded-xl px-4 focus:ring-2 focus:ring-blue-500 outline-none text-slate-900"
                  >
                    <option value="">Select Stream</option>
                    <option value="Science">Science</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Arts">Arts</option>
                  </select>
                </div>

                {newStudent.stream === 'Science' && (
                  <div className="space-y-6">
                    <div>
                      <p className="text-sm font-semibold text-slate-700 mb-3">Compulsory Subjects (Locked)</p>
                      <div className="flex flex-wrap gap-2">
                        {scienceCompulsory.map(s => (
                          <div key={s} className="px-4 py-2 bg-slate-100 text-slate-400 rounded-full text-sm font-medium flex items-center gap-2">
                            <Check size={14} /> {s}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-700 mb-3">Primary Subjects (Select Required)</p>
                      <div className="flex flex-wrap gap-2">
                        {sciencePrimary.map(s => (
                          <Chip 
                            key={s} 
                            label={s} 
                            selected={newStudent.subjects?.includes(s)} 
                            onClick={() => toggleSubject(s)} 
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-700 mb-1">Electives</p>
                      <p className="text-xs text-blue-600 mb-3 font-medium">Select 1-2 subjects</p>
                      <div className="flex flex-wrap gap-2">
                        {scienceElectives.map(s => (
                          <Chip 
                            key={s} 
                            label={s} 
                            selected={newStudent.subjects?.includes(s)} 
                            onClick={() => toggleSubject(s)} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {newStudent.stream === 'Commerce' && (
                  <div className="space-y-6">
                    <div>
                      <p className="text-sm font-semibold text-slate-700 mb-3">Compulsory Subjects (Locked)</p>
                      <div className="flex flex-wrap gap-2">
                        {commerceCompulsory.map(s => (
                          <div key={s} className="px-4 py-2 bg-slate-100 text-slate-400 rounded-full text-sm font-medium flex items-center gap-2">
                            <Check size={14} /> {s}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-700 mb-1">Electives</p>
                      <p className="text-xs text-blue-600 mb-3 font-medium">Select 1-2 subjects</p>
                      <div className="flex flex-wrap gap-2">
                        {commerceElectives.map(s => (
                          <Chip 
                            key={s} 
                            label={s} 
                            selected={newStudent.subjects?.includes(s)} 
                            onClick={() => toggleSubject(s)} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </section>

          <Button type="submit" className="w-full">
            Register Student
          </Button>
        </form>
      </motion.div>
    );
  };

  const renderSuccess = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="flex flex-col items-center justify-center min-h-screen px-6 py-12 bg-white text-center"
    >
      <div className="size-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8">
        <Check size={48} strokeWidth={3} />
      </div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Registration Successful!</h1>
      <p className="text-slate-500 mb-10">Student has been added to the system. Login credentials have been generated.</p>

      <div className="w-full bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-10 text-left">
        <p className="text-xs font-bold text-slate-400 uppercase mb-4">Student Credentials</p>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-slate-500">Username:</span>
            <span className="font-mono font-bold text-slate-900">STU_2024_089</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Password:</span>
            <span className="font-mono font-bold text-slate-900">EDU@9876</span>
          </div>
        </div>
      </div>

      <div className="w-full space-y-4">
        <Button className="w-full bg-[#25D366] hover:bg-[#128C7E] border-none shadow-[#25D366]/20">
          <Share2 size={20} /> Share via WhatsApp
        </Button>
        <Button variant="outline" onClick={() => navigate('DASHBOARD')} className="w-full">
          Back to Dashboard
        </Button>
      </div>
    </motion.div>
  );

  const renderAttendance = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen bg-[#f8fafc] pb-24"
    >
      <header className="px-6 py-6 bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate('DASHBOARD')} className="p-2 -ml-2 text-slate-600 cursor-pointer">
            <ChevronLeft size={24} />
          </button>
          <h2 className="text-xl font-bold text-slate-900">Attendance Tracker</h2>
        </div>
        
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-4" />
            <input 
              placeholder="Search student..." 
              className="w-full h-10 bg-slate-50 border border-slate-100 rounded-lg pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="size-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-600 cursor-pointer">
            <Filter size={18} />
          </button>
        </div>
      </header>

      <div className="px-6 py-6 space-y-4">
        <div className="flex justify-between items-center text-sm">
          <p className="text-slate-500">Showing 42 Students</p>
          <p className="text-blue-600 font-bold">10th March, 2024</p>
        </div>

        {MOCK_STUDENTS.map((student) => (
          <div key={student.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <h4 className="font-bold text-slate-900">{student.name}</h4>
              <p className="text-xs text-slate-500">Roll No: {student.id.replace('S', '0')}</p>
            </div>
            <div className="flex gap-1 bg-slate-50 p-1 rounded-xl">
              <button className="px-3 py-1.5 rounded-lg text-[10px] font-bold bg-green-500 text-white shadow-sm cursor-pointer">P</button>
              <button className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-slate-400 hover:bg-red-500 hover:text-white transition-colors cursor-pointer">A</button>
              <button className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-slate-400 hover:bg-amber-500 hover:text-white transition-colors cursor-pointer">L</button>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-6 left-6 right-6 z-30">
        <Button className="w-full shadow-xl">Submit Attendance</Button>
      </div>
    </motion.div>
  );

  const renderGrading = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen bg-white pb-24"
    >
      <header className="px-6 py-6 bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate('DASHBOARD')} className="p-2 -ml-2 text-slate-600 cursor-pointer">
            <ChevronLeft size={24} />
          </button>
          <h2 className="text-xl font-bold text-slate-900">Student Grading</h2>
        </div>
        
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          <Chip label="Unit Test 1" selected={true} />
          <Chip label="Unit Test 2" />
          <Chip label="Mid-Term" />
          <Chip label="Finals" />
        </div>
      </header>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50">
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Student</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Math</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Science</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Total</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_STUDENTS.map((student) => (
              <tr key={student.id} className="border-b border-slate-50">
                <td className="px-6 py-4">
                  <p className="font-bold text-slate-900 text-sm">{student.name}</p>
                  <p className="text-[10px] text-slate-400">{student.id}</p>
                </td>
                <td className="px-6 py-4">
                  <input className="w-12 h-8 bg-slate-50 border border-slate-100 rounded text-center text-sm font-bold outline-none focus:ring-1 focus:ring-blue-500" defaultValue="85" />
                </td>
                <td className="px-6 py-4">
                  <input className="w-12 h-8 bg-slate-50 border border-slate-100 rounded text-center text-sm font-bold outline-none focus:ring-1 focus:ring-blue-500" defaultValue="78" />
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-bold text-blue-600">163</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-6">
        <Button className="w-full">Save Marks</Button>
      </div>
    </motion.div>
  );

  return (
    <div className="font-sans antialiased text-slate-900 bg-slate-50 min-h-screen">
      <AnimatePresence mode="wait">
        {screen === 'LOGIN' && renderLogin()}
        {screen === 'OTP' && renderOTP()}
        {screen === 'DASHBOARD' && renderDashboard()}
        {screen === 'ADD_STUDENT' && renderAddStudent()}
        {screen === 'SUCCESS' && renderSuccess()}
        {screen === 'ATTENDANCE' && renderAttendance()}
        {screen === 'GRADING' && renderGrading()}
      </AnimatePresence>
    </div>
  );
}
