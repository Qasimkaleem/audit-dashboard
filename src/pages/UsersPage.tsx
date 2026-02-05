import React, { useState } from 'react';
import { CV_DATA } from '@/features/dashboard/data/cvData';
import { Mail, Phone, MapPin, Linkedin, Github, ExternalLink, Briefcase, GraduationCap, Code, Database, Globe, Wrench, Lock, Unlock, X } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

export function UsersPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === CV_DATA.contact.phone) {
      setIsVisible(true);
      setShowModal(false);
      setError(false);
      setPassword('');
    } else {
      setError(true);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12 animate-in fade-in duration-700">
      {/* Privacy Status Banner */}
      {!isVisible && (
        <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl flex items-center justify-between text-amber-800 text-sm animate-in slide-in-from-top-2 duration-500">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4" />
            <span>Sensitive contact information is currently protected. Click on a blurred field to unlock.</span>
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1.5 font-bold hover:underline"
          >
            <Unlock className="w-4 h-4" /> Unlock All
          </button>
        </div>
      )}

      {/* Header Section */}
      <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110 duration-500" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2 underline decoration-red-600 decoration-4 underline-offset-4">{CV_DATA.name}</h1>
            <p className="text-xl text-red-600 font-semibold tracking-wide">{CV_DATA.title}</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
            <a href={`mailto:${CV_DATA.contact.email}`} className="flex items-center gap-3 text-sm text-gray-600 hover:text-red-600 transition-colors">
              <Mail className="w-4 h-4" /> {CV_DATA.contact.email}
            </a>
            
            <button 
              onClick={() => !isVisible && setShowModal(true)}
              className={cn(
                "flex items-center gap-3 text-sm transition-all group/info",
                isVisible ? "text-gray-600" : "cursor-pointer text-gray-400"
              )}
            >
              <Phone className="w-4 h-4 text-inherit" />
              <span className={cn(
                "transition-all duration-500",
                !isVisible && "blur-[5px] select-none"
              )}>
                {isVisible ? CV_DATA.contact.phone : "03034260051"}
              </span>
              {!isVisible && <Lock className="w-3 h-3 opacity-0 group-hover/info:opacity-100 transition-opacity" />}
            </button>

            <button 
              onClick={() => !isVisible && setShowModal(true)}
              className={cn(
                "flex items-center gap-3 text-sm transition-all group/info",
                isVisible ? "text-gray-600" : "cursor-pointer text-gray-400"
              )}
            >
              <MapPin className="w-4 h-4 text-inherit" />
              <span className={cn(
                "transition-all duration-500",
                !isVisible && "blur-[5px] select-none"
              )}>
                {isVisible ? CV_DATA.contact.location : "House # 377 Block 1 sector C-1 Township"}
              </span>
              {!isVisible && <Lock className="w-3 h-3 opacity-0 group-hover/info:opacity-100 transition-opacity" />}
            </button>

            <div className="flex gap-4 mt-1 sm:mt-0">
              <a href={`https://${CV_DATA.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-50 rounded-lg text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href={`https://${CV_DATA.contact.github}`} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-50 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-200 transition-all">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Password Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-300 relative">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Unlock Information</h3>
              <p className="text-gray-500 text-sm mt-1">Please enter the password to view sensitive contact details.</p>
            </div>
            
            <form onSubmit={handleVerify} className="space-y-4">
              <div>
                <input
                  autoFocus
                  type="password"
                  placeholder="Enter Password"
                  className={cn(
                    "w-full px-4 py-3 rounded-xl border transition-all text-center text-lg tracking-widest outline-none",
                    error ? "border-red-500 bg-red-50 text-red-900" : "border-gray-200 focus:border-red-600 focus:ring-4 focus:ring-red-600/10"
                  )}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(false);
                  }}
                />
                {error && <p className="text-red-600 text-xs mt-2 text-center font-medium">Incorrect password. Please try again.</p>}
              </div>
              
              <button
                type="submit"
                className="w-full bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700 transition-all active:scale-[0.98] shadow-lg shadow-red-600/20"
              >
                Verify & Unlock
              </button>

              <p className="text-[10px] text-gray-400 text-center uppercase tracking-tighter mt-4">
                Hint: Use the owner's phone number
              </p>
            </form>
          </div>
        </div>
      )}

      {/* Summary */}
      <Card className="p-8 border-gray-100 animate-in slide-in-from-bottom-4 duration-700 delay-100">
        <h2 className="text-lg font-bold text-gray-900 uppercase tracking-widest border-b-2 border-red-600 w-fit mb-6">Professional Summary</h2>
        <p className="text-gray-700 leading-relaxed text-lg italic">
          "{CV_DATA.summary}"
        </p>
      </Card>

      {/* Core Skills */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4 duration-700 delay-200">
        {CV_DATA.skills.map((skill) => (
          <Card key={skill.category} className="p-6 border-gray-100 hover:border-red-200 hover:shadow-md transition-all group">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-50 text-red-600 rounded-lg group-hover:bg-red-600 group-hover:text-white transition-colors">
                {skill.category === 'Frontend' && <Code className="w-5 h-5" />}
                {skill.category === 'Backend' && <Database className="w-5 h-5" />}
                {skill.category === 'Blockchain' && <Globe className="w-5 h-5" />}
                {skill.category === 'Tools' && <Wrench className="w-5 h-5" />}
                {skill.category === 'Databases' && <Database className="w-5 h-5" />}
              </div>
              <h3 className="font-bold text-gray-900 uppercase tracking-wider text-sm">{skill.category}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skill.items.map(item => (
                <span key={item} className="px-3 py-1 bg-gray-50 text-gray-600 text-xs font-medium rounded-full border border-gray-100 group-hover:border-red-100 transition-colors">
                  {item}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Experience */}
      <Card className="p-8 border-gray-100 animate-in slide-in-from-bottom-4 duration-700 delay-300">
        <div className="flex items-center gap-3 mb-8">
          <Briefcase className="w-6 h-6 text-red-600" />
          <h2 className="text-lg font-bold text-gray-900 uppercase tracking-widest border-b-2 border-red-600 w-fit">Work Experience</h2>
        </div>
        
        <div className="space-y-12 relative left-2">
          <div className="absolute left-[-5px] top-2 bottom-2 w-0.5 bg-gray-200" />
          
          {CV_DATA.experience.map((exp, idx) => (
            <div key={idx} className="relative pl-8 group">
              <div className="absolute left-[-11px] top-1.5 w-3 h-3 bg-white border-2 border-red-600 rounded-full group-hover:scale-125 transition-transform" />
              
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2 gap-1">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{exp.role}</h3>
                  <p className="text-red-600 font-semibold">{exp.company}</p>
                </div>
                <div className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full h-fit">
                  {exp.period}
                </div>
              </div>
              
              {exp.location && <p className="text-sm text-gray-400 mb-3 flex items-center gap-1"><MapPin className="w-3 h-3" /> {exp.location}</p>}
              <p className="text-gray-600 leading-relaxed text-sm max-w-3xl">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Projects */}
      <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-700 delay-400">
        <div className="flex items-center gap-3">
          <Code className="w-6 h-6 text-red-600" />
          <h2 className="text-lg font-bold text-gray-900 uppercase tracking-widest border-b-2 border-red-600 w-fit">Key Projects</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CV_DATA.projects.map((project) => (
            <Card key={project.name} className="p-6 border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-red-600 transition-colors">{project.name}</h3>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-tighter">{project.type}</p>
                </div>
                <div className="p-2 bg-gray-50 rounded-lg">
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                {project.description}
              </p>
            </Card>
          ))}
        </div>
      </div>

      {/* Education */}
      <Card className="p-8 border-gray-100 animate-in slide-in-from-bottom-4 duration-700 delay-500">
        <div className="flex items-center gap-3 mb-6">
          <GraduationCap className="w-6 h-6 text-red-600" />
          <h2 className="text-lg font-bold text-gray-900 uppercase tracking-widest border-b-2 border-red-600 w-fit">Education</h2>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{CV_DATA.education.degree}</h3>
            <p className="text-red-600 font-semibold text-lg">{CV_DATA.education.institution}</p>
            <p className="text-sm text-gray-400 flex items-center gap-1 mt-1"><MapPin className="w-3 h-3" /> {CV_DATA.education.location}</p>
          </div>
          <div className="text-sm font-medium text-gray-500 bg-gray-100 px-4 py-2 rounded-lg">
            {CV_DATA.education.period}
          </div>
        </div>
      </Card>
    </div>
  );
}

