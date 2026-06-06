'use client';

import React, { useState, useRef } from 'react';
import { 
    Form, 
    Fieldset, 
    TextField, 
    TextArea, 
    Label, 
    Input, 
    Select, 
    ListBox, 
    Button, 
    toast
} from '@heroui/react';
import { ArrowUpToLine, Globe, Layers, Pencil, ChevronDown, MapPin, Briefcase } from '@gravity-ui/icons';
import { createCompany } from '@/lib/actions/companys';

// Layout Shared Style Constants (Premium Dark Aesthetic)
const textInputClass = "w-full bg-zinc-900/50 border border-zinc-800 text-white rounded-lg px-3 py-2.5 outline-none placeholder:text-zinc-600 focus:border-zinc-700 transition";
const selectBoxClass = "w-full flex flex-col gap-1";
const triggerClasses = "w-full bg-zinc-900/50 border border-zinc-800 text-white rounded-lg px-3 py-2.5 flex items-center justify-between outline-none data-[hover=true]:border-zinc-700";
const popoverClasses = "bg-zinc-950 border border-zinc-800 rounded-lg p-1 shadow-xl min-w-[200px]";
const listItemClasses = "text-zinc-300 px-3 py-2 rounded-md cursor-pointer hover:bg-zinc-900 hover:text-white outline-none data-[focused=true]:bg-zinc-900";
const textAreaClass = "w-full bg-zinc-900/50 border border-zinc-800 text-white rounded-lg p-3 outline-none placeholder:text-zinc-600 focus:border-zinc-700 transition resize-none";

export default function CompanyProfile({ sessionUser, recruiterCompany }) {
    const fileInputRef = useRef(null);
    
    // 1. Core State
    const [companyData, setCompanyData] = useState(recruiterCompany || null); // Init with null to trigger blank template structure
    const [isEditing, setIsEditing] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [logoPreview, setLogoPreview] = useState("");

    // 2. Client side Imgbb Upload Handler
    const handleLogoChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            toast.error("File size is too large! Maximum limit is 5MB.");
            return;
        }

        setIsUploading(true);
        const localUrl = URL.createObjectURL(file);
        setLogoPreview(localUrl);

        const imgbbApiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY; 
        const uploadFormData = new FormData();
        uploadFormData.append("image", file);

        try {
            const response = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbApiKey}`, {
                method: "POST",
                body: uploadFormData,
            });
            const data = await response.json();
              
            if (data.success) {
                setLogoPreview(data.data.url); 
                toast.success("Logo uploaded to cloud successfully!");
            } else {
                toast.error("Logo upload failed. Please try again.");
            }
        } catch (error) {
            console.error("Error uploading image to Imgbb:", error);
            toast.error("An error occurred during image upload.");
        } finally {
            setIsUploading(false);
        }
    };

    // 3. Submit Profile Form Data
    const handleSave = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(e.currentTarget);
        
        const name = formData.get('name');
        const website = formData.get('website');
        const industry = formData.get('industry');
        const location = formData.get('location');
        const employeeCount = formData.get('employeeCount');
        const description = formData.get('description');

        // Validation Checks
        if (!name || !website || !location) {
            toast.error("Please fill in all required fields.");
            setIsSubmitting(false);
            return;
        }

        const updatedCompanyPayload = {
            name,
            industry: industry || 'Technology',
            website: website.startsWith('http') ? website : `https://${website}`,
            location,
            employeeCount: employeeCount || '1-10',
            description,
            logo: logoPreview || (companyData ? companyData.logo : ''),
            status: companyData ? companyData.status : 'Pending',
            recruiterId: sessionUser?.id, // Associate company with current user
        };

        try {
            const result = await createCompany(updatedCompanyPayload);
            
            if (result && result.insertedId) {
                setCompanyData(updatedCompanyPayload);
                setIsEditing(false);
                toast.success("Company registered successfully!");
            } else {
                toast.error(result?.error || "Failed to save company to database.");
            }
        } catch (error) {
            console.error("Database save error:", error);
            toast.error("An error occurred while saving to database.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // 4. Toggle helpers
    const startRegistration = () => {
        setLogoPreview('');
        setIsEditing(true);
    };

    const startEditing = () => {
        setLogoPreview(companyData?.logo || '');
        setIsEditing(true);
    };

    const getStatusStyle = (currentStatus) => {
        switch (currentStatus) {
            case "Approved": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
            case "Rejected": return "bg-rose-500/10 text-rose-400 border-rose-500/20";
            default: return "bg-amber-500/10 text-amber-400 border-amber-500/20";
        }
    };

    // --- SUB-VIEW 1: Empty Profile View ---
    if (!companyData?._id && !isEditing) {
        return (
            <div className="max-w-2xl mx-auto my-12 bg-zinc-950 border border-zinc-900 rounded-xl p-8 text-center space-y-6">
                <div className="w-16 h-16 bg-zinc-900/50 rounded-full flex items-center justify-center mx-auto border border-zinc-800">
                    <Briefcase size={24} className="text-zinc-500" />
                </div>
                <div className="space-y-2">
                    <h2 className="text-xl font-semibold text-zinc-200">No Company Registered Yet</h2>
                    <p className="text-sm text-zinc-500 max-w-sm mx-auto">
                        To start posting jobs and hiring talent on HireLoop, configure your workspace profile first.
                    </p>
                </div>
                <Button 
                    onPress={startRegistration}
                    className="bg-white text-black font-semibold hover:bg-zinc-200 rounded-lg px-6 h-11 transition-all"
                >
                    Register Company
                </Button>
            </div>
        );
    }

    // --- SUB-VIEW 2: Presentation Dashboard View ---
    if (companyData && !isEditing) {
        return (
            <div className="max-w-4xl mx-auto my-8 bg-zinc-950 border border-zinc-900 rounded-xl p-8 space-y-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-900 pb-6">
                    <div className="flex items-center gap-4">
                        {companyData.logo ? (
                            <img src={companyData.logo} alt={companyData.name} className="w-16 h-16 rounded-xl object-contain bg-zinc-900 p-2 border border-zinc-800" />
                        ) : (
                            <div className="w-16 h-16 rounded-xl bg-zinc-900 flex items-center justify-center border border-zinc-800">
                                <Briefcase size={24} className="text-zinc-600" />
                            </div>
                        )}
                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl font-bold text-white">{companyData.name}</h1>
                                <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${getStatusStyle(companyData.status)}`}>
                                    {companyData.status}
                                </span>
                            </div>
                            <a href={companyData.website} target="_blank" rel="noreferrer" className="text-sm text-zinc-400 hover:underline flex items-center gap-1 mt-1">
                                <Globe size={14} className="text-zinc-500" /> {companyData.website}
                            </a>
                        </div>
                    </div>
                    <Button 
                        onPress={startEditing}
                        variant="bordered"
                        className="border-zinc-800 text-zinc-300 hover:bg-zinc-900 rounded-lg px-4 font-medium h-10 flex items-center gap-2"
                    >
                        <Pencil size={14} /> Edit Profile
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-zinc-900/30 border border-zinc-900 p-4 rounded-lg">
                        <span className="text-xs text-zinc-500 uppercase font-semibold block">Industry Category</span>
                        <span className="text-zinc-300 font-medium mt-1 block">{companyData.industry}</span>
                    </div>
                    <div className="bg-zinc-900/30 border border-zinc-900 p-4 rounded-lg">
                        <span className="text-xs text-zinc-500 uppercase font-semibold block">Location</span>
                        <span className="text-zinc-300 font-medium mt-1 block">{companyData.location}</span>
                    </div>
                    <div className="bg-zinc-900/30 border border-zinc-900 p-4 rounded-lg">
                        <span className="text-xs text-zinc-500 uppercase font-semibold block">Company Scale</span>
                        <span className="text-zinc-300 font-medium mt-1 block">{companyData.employeeCount} Employees</span>
                    </div>
                </div>

                {companyData.description && (
                    <div className="space-y-2">
                        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">About our Vision & Culture</h3>
                        <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap bg-zinc-900/20 border border-zinc-900/60 p-4 rounded-xl">
                            {companyData.description}
                        </p>
                    </div>
                )}
            </div>
        );
    }

    // --- SUB-VIEW 3: Form Structure (Registration & Edit) ---
    return (
        <div className="max-w-3xl mx-auto my-8 bg-zinc-950 p-8 border border-zinc-900 rounded-xl">
            <Form onSubmit={handleSave} className="space-y-8">
                <Fieldset className="space-y-6 w-full">
                    <legend className="text-xl font-semibold text-zinc-200 border-b border-zinc-900 w-full pb-3 mb-2">
                        {companyData ? 'Update Company Profile' : 'Configure Workspace Platform'}
                    </legend>

                    {/* ROW 1: Company Name + Industry */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <TextField name="name" defaultValue={companyData?.name || ''} className="flex flex-col gap-1 w-full">
                            <Label className="text-zinc-400 font-medium text-sm">Company Name</Label>
                            <Input placeholder="e.g. Acme Corp" className={textInputClass} />
                        </TextField>

                        <Select className={selectBoxClass} name="industry" defaultSelectedKeys={[companyData?.industry || 'Technology']}>
                            <Label className="text-zinc-400 font-medium text-sm mb-1 block">Industry / Category</Label>
                            <Select.Trigger className={triggerClasses}>
                                <Select.Value className="text-white" />
                                <Select.Indicator><ChevronDown size={16} className="text-zinc-500" /></Select.Indicator>
                            </Select.Trigger>
                            <Select.Popover className={popoverClasses}>
                                <ListBox className="outline-none">
                                    <ListBox.Item id="Technology" className={listItemClasses} textValue="Technology">Technology</ListBox.Item>
                                    <ListBox.Item id="Design" className={listItemClasses} textValue="Design & Creative">Design & Creative</ListBox.Item>
                                    <ListBox.Item id="Finance" className={listItemClasses} textValue="Finance">Finance</ListBox.Item>
                                    <ListBox.Item id="Marketing" className={listItemClasses} textValue="Marketing">Marketing</ListBox.Item>
                                </ListBox>
                            </Select.Popover>
                        </Select>
                    </div>

                    {/* ROW 2: Website URL + Location */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <TextField name="website" defaultValue={companyData?.website?.replace(/^https?:\/\//, '') || ''} className="flex flex-col gap-1 w-full">
                            <Label className="text-zinc-400 font-medium text-sm">Website URL</Label>
                            <div className="relative flex items-center">
                                <span className="absolute left-3 text-zinc-600 text-sm font-medium select-none pointer-events-none border-r border-zinc-800 pr-2">
                                    https://
                                </span>
                                <Input placeholder="www.company.com" className={`${textInputClass} pl-20`} />
                            </div>
                        </TextField>

                        <TextField name="location" defaultValue={companyData?.location || ''} className="flex flex-col gap-1 w-full">
                            <Label className="text-zinc-400 font-medium text-sm">Location</Label>
                            <div className="relative flex items-center">
                                <MapPin size={16} className="absolute left-3 text-zinc-600 pointer-events-none z-10" />
                                <Input placeholder="City, Country" className={`${textInputClass} pl-10`} />
                            </div>
                        </TextField>
                    </div>

                    {/* ROW 3: Employee Count + Logo Upload */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                        <Select className={selectBoxClass} name="employeeCount" defaultSelectedKeys={[companyData?.employeeCount || '1-10']}>
                            <Label className="text-zinc-400 font-medium text-sm mb-1 block">Employee Count Range</Label>
                            <Select.Trigger className={triggerClasses}>
                                <Select.Value className="text-white" />
                                <Select.Indicator><ChevronDown size={16} className="text-zinc-500" /></Select.Indicator>
                            </Select.Trigger>
                            <Select.Popover className={popoverClasses}>
                                <ListBox className="outline-none">
                                    <ListBox.Item id="1-10" className={listItemClasses} textValue="1-10 employees">1-10 employees</ListBox.Item>
                                    <ListBox.Item id="11-50" className={listItemClasses} textValue="11-50 employees">11-50 employees</ListBox.Item>
                                    <ListBox.Item id="51-200" className={listItemClasses} textValue="51-200 employees">51-200 employees</ListBox.Item>
                                    <ListBox.Item id="201" className={listItemClasses} textValue="201+ employees">201+ employees</ListBox.Item>
                                </ListBox>
                            </Select.Popover>
                        </Select>

                        <div className="flex flex-col gap-1 w-full">
                            <span className="text-zinc-400 font-medium text-sm">Company Logo</span>
                            <div className="flex items-center gap-4 mt-1">
                                <label className="w-14 h-14 border border-dashed border-zinc-700 hover:border-zinc-500 bg-zinc-900/40 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-colors group relative overflow-hidden">
                                    <input 
                                        type="file" 
                                        ref={fileInputRef}
                                        accept="image/png, image/jpeg" 
                                        onChange={handleLogoChange} 
                                        className="hidden" 
                                    />
                                    {logoPreview ? (
                                        <img src={logoPreview} alt="Logo Preview" className="w-full h-full object-cover" />
                                    ) : (
                                        <ArrowUpToLine size={18} className="text-zinc-400 group-hover:text-zinc-200 transition-colors" />
                                    )}
                                </label>
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium text-zinc-300">
                                        {isUploading ? 'Uploading to cloud...' : 'Upload image'}
                                    </span>
                                    <span className="text-xs text-zinc-600 mt-0.5">PNG, JPG up to 5MB</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ROW 4: Brief Description */}
                    <TextField name="description" defaultValue={companyData?.description || ''} className="flex flex-col gap-1 w-full">
                        <Label className="text-zinc-400 font-medium text-sm">Brief Description</Label>
                        <TextArea
                            placeholder="Tell us about your company's mission and culture..."
                            rows={4}
                            className={textAreaClass}
                        />
                    </TextField>
                </Fieldset>

                {/* Actions Block */}
                <div className="flex justify-end gap-3 pt-5 border-t border-zinc-900 w-full">
                    {companyData && (
                        <Button
                            type="button"
                            variant="bordered"
                            onPress={() => setIsEditing(false)}
                            className="border-zinc-800 text-zinc-400 hover:bg-zinc-900 rounded-lg px-5 font-medium h-11"
                        >
                            Cancel
                        </Button>
                    )}
                    <Button
                        type="submit"
                        isLoading={isSubmitting}
                        disabled={isUploading}
                        className="bg-white text-black font-semibold hover:bg-zinc-200 rounded-lg px-6 transition-colors h-11"
                    >
                        {companyData ? 'Save Updates' : 'Complete Setup'}
                    </Button>
                </div>
            </Form>
        </div>
    );
}