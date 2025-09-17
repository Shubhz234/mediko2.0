"use client";
import { cn } from "@/lib/utils";
import React from "react";
import {
  IconStethoscope,
  IconBrain,
  IconClock,
  IconUsers,
  IconShield,
  IconReportMedical,
} from "@tabler/icons-react";
import { motion } from "motion/react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { Badge } from "@/components/ui/badge";

export function FeatureBentoGrid() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="text-center mb-16 sm:mb-20 lg:mb-24">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 dark:text-slate-100 mb-4 sm:mb-6"
        >
          Why Choose <span className="bg-gradient-to-r from-emerald-400 via-emerald-600 to-emerald-800 bg-clip-text text-transparent">Mediko AI</span>?
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm sm:text-base md:text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed"
        >
          Revolutionary AI-powered healthcare platform that brings medical expertise to your fingertips. 
          Experience personalized consultations with advanced voice technology and comprehensive health insights.
        </motion.p>
      </div>
      
      <BentoGrid className="auto-rows-[18rem] sm:auto-rows-[20rem] md:auto-rows-[22rem] lg:auto-rows-[24rem]">
        {items.map((item, i) => (
          <BentoGridItem
            key={i}
            title={item.title}
            description={item.description}
            header={item.header}
            className={cn(
              "overflow-hidden",
              item.className
            )}
            icon={item.icon}
          />
        ))}
      </BentoGrid>
    </div>
  );
}

const VoiceConsultationDemo = () => {
  const [currentMessage, setCurrentMessage] = React.useState(0);
  
  const messages = [
    { role: "ai", text: "Hello! I'm Dr. Sarah, your AI physician. How are you feeling?" },
    { role: "user", text: "I've been having headaches for 3 days..." },
    { role: "ai", text: "I understand. Can you describe the intensity?" },
    { role: "user", text: "Moderate pain, worse in the evening." }
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-1 w-full h-full min-h-[4rem] bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20 rounded-xl p-3 flex-col justify-center">
      <div className="space-y-2">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs font-medium text-emerald-700">Live Consultation</span>
        </div>
        
        <motion.div
          key={currentMessage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`flex ${messages[currentMessage].role === 'user' ? 'justify-end' : 'justify-start'}`}
        >
          <div className={`max-w-[90%] p-2 rounded-2xl ${
            messages[currentMessage].role === 'user' 
              ? 'bg-emerald-600 text-white' 
              : 'bg-white dark:bg-neutral-800 border shadow-sm'
          }`}>
            <p className="text-xs leading-tight">{messages[currentMessage].text}</p>
          </div>
        </motion.div>
        
        <div className="flex items-center gap-1 mt-2">
          <div className="w-5 h-5 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 flex items-center justify-center">
            <IconStethoscope className="w-3 h-3 text-white" />
          </div>
          <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-emerald-500"
              animate={{ width: ["0%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const AIAnalysisDemo = () => {
  const symptoms = [
    { name: "Headache", severity: 85, color: "bg-red-500" },
    { name: "Fatigue", severity: 60, color: "bg-orange-500" },
    { name: "Nausea", severity: 30, color: "bg-yellow-500" },
  ];

  return (
    <div className="flex flex-1 w-full h-full min-h-[4rem] bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-3">
      <div className="w-full">
        <div className="flex items-center gap-1 mb-2">
          <IconBrain className="w-4 h-4 text-blue-600" />
          <span className="font-semibold text-blue-700 text-xs">AI Analysis</span>
        </div>
        
        <div className="space-y-1.5">
          {symptoms.map((symptom, index) => (
            <motion.div
              key={symptom.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-white dark:bg-neutral-800 rounded p-1.5 border"
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-medium">{symptom.name}</span>
                <Badge variant="outline" className="text-[10px] h-4">
                  {symptom.severity}%
                </Badge>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1">
                <motion.div
                  className={`h-1 rounded-full ${symptom.color}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${symptom.severity}%` }}
                  transition={{ duration: 1, delay: index * 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-2 p-1.5 bg-emerald-50 dark:bg-emerald-900/20 rounded border border-emerald-200">
          <p className="text-[10px] text-emerald-700 font-medium">
            💡 Consider consulting a neurologist
          </p>
        </div>
      </div>
    </div>
  );
};

const AvailabilityDemo = () => {
  const timeZones = [
    { city: "NY", time: "2:30 PM", available: true },
    { city: "LDN", time: "7:30 PM", available: true },
    { city: "TKY", time: "3:30 AM", available: true },
    { city: "SYD", time: "5:30 AM", available: true },
  ];

  return (
    <div className="flex flex-1 w-full h-full min-h-[4rem] bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-2">
      <div className="w-full">
        <div className="text-center mb-2">
          <IconClock className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
          <h3 className="font-bold text-emerald-700 text-xs">24/7 Global</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-1">
          {timeZones.map((zone, index) => (
            <motion.div
              key={zone.city}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-neutral-800 rounded p-1 border text-center"
            >
              <div className="flex items-center justify-center gap-0.5 mb-0.5">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] font-medium">{zone.city}</span>
              </div>
              <p className="text-[10px] text-gray-600">{zone.time}</p>
              <Badge variant="secondary" className="text-[8px] mt-0.5 bg-green-100 text-green-700 px-1">
                Available
              </Badge>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-2 text-center">
          <p className="text-[10px] text-emerald-600 font-medium">
            🌍 AI doctors never sleep
          </p>
        </div>
      </div>
    </div>
  );
};

const SpecialistNetwork = () => {
  const specialists = [
    { name: "General", patients: "10K+", rating: 4.9, color: "from-emerald-400 to-emerald-600", icon: "GP" },
    { name: "Cardio", patients: "5K+", rating: 4.8, color: "from-red-400 to-red-600", icon: "CD" },
    { name: "Derm", patients: "8K+", rating: 4.9, color: "from-purple-400 to-purple-600", icon: "DR" },
    { name: "Peds", patients: "12K+", rating: 5.0, color: "from-blue-400 to-blue-600", icon: "PD" },
  ];

  return (
    <div className="flex flex-1 w-full h-full min-h-[4rem] bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-2">
      <div className="w-full">
        <div className="text-center mb-2">
          <IconUsers className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
          <h3 className="font-bold text-indigo-700 text-xs">10+ Specialties</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-1">
          {specialists.map((specialist, index) => (
            <motion.div
              key={specialist.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-neutral-800 rounded p-1 border text-center"
            >
              <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${specialist.color} flex items-center justify-center mx-auto`}>
                <span className="text-white text-[10px] font-bold">{specialist.icon}</span>
              </div>
              <p className="text-[10px] font-medium mt-0.5">{specialist.name}</p>
              <div className="flex justify-between items-center text-[10px] mt-0.5">
                <span className="text-gray-500">{specialist.patients}</span>
                <div className="flex items-center gap-0.5">
                  <span className="text-yellow-500 text-[8px]">⭐</span>
                  <span>{specialist.rating}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-1.5 text-center">
          <Badge variant="outline" className="text-[10px]">
            +6 more specialties
          </Badge>
        </div>
      </div>
    </div>
  );
};

const SecurityDemo = () => {
  const securityFeatures = [
    { name: "HIPAA Compliant", icon: "🛡️", status: "Active" },
    { name: "Encryption", icon: "🔒", status: "Secured" },
    { name: "Data Privacy", icon: "🔐", status: "Protected" },
  ];

  return (
    <div className="flex flex-1 w-full h-full min-h-[4rem] bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-900/20 dark:to-slate-900/20 rounded-xl p-2">
      <div className="w-full">
        <div className="text-center mb-2">
          <IconShield className="w-5 h-5 text-slate-600 mx-auto mb-1" />
          <h3 className="font-bold text-slate-700 text-xs">Enterprise Security</h3>
        </div>
        
        <div className="space-y-1">
          {securityFeatures.map((feature, index) => (
            <motion.div
              key={feature.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between bg-white dark:bg-neutral-800 rounded p-1 border"
            >
              <div className="flex items-center gap-1">
                <span className="text-xs">{feature.icon}</span>
                <span className="text-[10px] font-medium">{feature.name}</span>
              </div>
              <Badge variant="secondary" className="text-[10px] bg-green-100 text-green-700">
                {feature.status}
              </Badge>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-1.5 p-1 bg-blue-50 dark:bg-blue-900/20 rounded border border-blue-200">
          <p className="text-[10px] text-blue-700 text-center font-medium">
            🏥 Health data secured
          </p>
        </div>
      </div>
    </div>
  );
};

const HealthReportsDemo = () => {
  const reportStats = [
    { label: "Reports", value: "50K+", trend: "+12%" },
    { label: "Accuracy", value: "94.5%", trend: "+2.1%" },
    { label: "Response", value: "< 2min", trend: "-15%" },
  ];

  return (
    <div className="flex flex-1 w-full h-full min-h-[4rem] bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 rounded-xl p-2">
      <div className="w-full">
        <div className="flex items-center gap-1 mb-2">
          <IconReportMedical className="w-4 h-4 text-teal-600" />
          <h3 className="font-bold text-teal-700 text-xs">Health Reports</h3>
        </div>
        
        <div className="space-y-1.5">
          {reportStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2 }}
              className="bg-white dark:bg-neutral-800 rounded p-1.5 border"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-gray-600 mb-0.5">{stat.label}</p>
                  <p className="text-sm font-bold text-teal-700">{stat.value}</p>
                </div>
                <Badge variant="outline" className={`text-[10px] ${
                  stat.trend.startsWith('+') ? 'text-green-600 border-green-200' : 'text-blue-600 border-blue-200'
                }`}>
                  {stat.trend}
                </Badge>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-1.5 p-1 bg-teal-50 dark:bg-teal-900/20 rounded border border-teal-200">
          <p className="text-[10px] text-teal-700 text-center font-medium">
            📊 Detailed insights
          </p>
        </div>
      </div>
    </div>
  );
};

const items = [
  {
    title: "Voice Consultations",
    description: (
      <div className="space-y-1">
        <p className="text-xs text-neutral-600 dark:text-neutral-400">
          Human-like conversations with AI doctors using advanced speech recognition.
        </p>
        <div className="flex flex-wrap gap-1">
          <Badge variant="secondary" className="text-[10px]">Voice-First</Badge>
          <Badge variant="secondary" className="text-[10px]">Multi-Language</Badge>
        </div>
      </div>
    ),
    header: <VoiceConsultationDemo />,
    className: "md:col-span-1",
    icon: <IconStethoscope className="h-4 w-4 text-emerald-600" />,
  },
  {
    title: "Symptom Analysis",
    description: (
      <div className="space-y-1">
        <p className="text-xs text-neutral-600 dark:text-neutral-400">
          Advanced ML algorithms analyze symptoms with confidence scores.
        </p>
        <div className="flex flex-wrap gap-1">
          <Badge variant="secondary" className="text-[10px]">94.5% Accuracy</Badge>
          <Badge variant="secondary" className="text-[10px]">Instant Results</Badge>
        </div>
      </div>
    ),
    header: <AIAnalysisDemo />,
    className: "md:col-span-1",
    icon: <IconBrain className="h-4 w-4 text-emerald-600" />,
  },
  {
    title: "24/7 Availability",
    description: (
      <div className="space-y-1">
        <p className="text-xs text-neutral-600 dark:text-neutral-400">
          Access medical consultations anytime, anywhere across all time zones.
        </p>
        <div className="flex flex-wrap gap-1">
          <Badge variant="secondary" className="text-[10px]">Always Online</Badge>
          <Badge variant="secondary" className="text-[10px]">Global</Badge>
        </div>
      </div>
    ),
    header: <AvailabilityDemo />,
    className: "md:col-span-1",
    icon: <IconClock className="h-4 w-4 text-emerald-600" />,
  },
  {
    title: "Specialist Network",
    description: (
      <div className="space-y-1">
        <p className="text-xs text-neutral-600 dark:text-neutral-400">
          10+ medical specialties from general physicians to cardiologists.
        </p>
        <div className="flex flex-wrap gap-1">
          <Badge variant="secondary" className="text-[10px]">10+ Specialties</Badge>
          <Badge variant="secondary" className="text-[10px]">4.9★ Rating</Badge>
        </div>
      </div>
    ),
    header: <SpecialistNetwork />,
    className: "md:col-span-2 lg:col-span-2",
    icon: <IconUsers className="h-4 w-4 text-emerald-600" />,
  },
  {
    title: "Security & Privacy",
    description: (
      <div className="space-y-1">
        <p className="text-xs text-neutral-600 dark:text-neutral-400">
          HIPAA-compliant platform with end-to-end encryption for your data.
        </p>
        <div className="flex flex-wrap gap-1">
          <Badge variant="secondary" className="text-[10px]">HIPAA Compliant</Badge>
          <Badge variant="secondary" className="text-[10px]">Encrypted</Badge>
        </div>
      </div>
    ),
    header: <SecurityDemo />,
    className: "md:col-span-1",
    icon: <IconShield className="h-4 w-4 text-emerald-600" />,
  },
  {
    title: "Health Reports",
    description: (
      <div className="space-y-1">
        <p className="text-xs text-neutral-600 dark:text-neutral-400">
          Comprehensive medical reports with actionable insights.
        </p>
        <div className="flex flex-wrap gap-1">
          <Badge variant="secondary" className="text-[10px]">Instant Reports</Badge>
          <Badge variant="secondary" className="text-[10px]">PDF Export</Badge>
        </div>
      </div>
    ),
    header: <HealthReportsDemo />,
    className: "md:col-span-1",
    icon: <IconReportMedical className="h-4 w-4 text-emerald-600" />,
  },
];