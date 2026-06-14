"use client";

import { useState } from "react";
import {
  Form,
  Fieldset,
  TextField,
  Label,
  Input,
  TextArea,
  FieldError,
  Select,
  ListBox,
  Button,
  Chip,
} from "@heroui/react";
import { ArrowUpFromLine, Globe } from "@gravity-ui/icons";
import Image from "next/image";
import { createCompany } from "@/lib/actions/companies";
import { toast } from "react-toastify";

export default function CompanyProfile({recruiter, recruiterCompany}) {
   console.log("Recruiter:", recruiter);
  console.log("Recruiter Company:", recruiterCompany);
  const [company, setCompany] = useState(recruiterCompany);
  const [showForm, setShowForm] = useState(false);
 const [logoFile, setLogoFile] = useState(null);
const [logoUrl, setLogoUrl] = useState("");
const [isUploading, setIsUploading] = useState(false);
  const [errors, setErrors] = useState({});

  const textInputClass =
    "w-full text-white bg-[#1c1c1e] border border-zinc-800 hover:bg-[#242426] rounded-lg h-12 px-3 text-sm";

  const textAreaClass =
    "w-full text-white bg-[#1c1c1e] border border-zinc-800 hover:bg-[#242426] rounded-lg p-3 text-sm";

  const triggerClasses =
    "w-full flex items-center justify-between bg-[#1c1c1e] border border-zinc-800 h-12 rounded-lg px-3 text-white";

  const popoverClasses =
    "bg-[#1c1c1e] border border-zinc-800 text-white rounded-lg";

    const handleLogoUpload = async (file) => {
  if (!file) return;

  setIsUploading(true);

  try {
    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY || "TEMP_KEY"}`,
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await response.json();

    if (result.success) {
      setLogoUrl(result.data.url);
      setLogoFile(file);
    } else {
      throw new Error("Upload failed");
    }
  } catch (err) {
    console.error(err);

    setErrors((prev) => ({
      ...prev,
      logo: "Image upload failed",
    }));
  } finally {
    setIsUploading(false);
  }
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const newErrors = {};

    if (!data.companyName)
      newErrors.companyName = "Company name is required";

    if (!data.website)
      newErrors.website = "Website URL is required";

    if (!data.location)
      newErrors.location = "Location is required";

    if (!data.description)
      newErrors.description = "Description is required";

   if (!logoUrl)
  newErrors.logo = "Logo is required";

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

   const companyData = {
  ...data,
  logoUrl,
  recruiterId: recruiter.id,
  status: company && company.status ? company.status : "Pending",
};

try {
  const res = await createCompany(companyData);

  console.log(res);

  if (res.insertedId || res.success) {
    const savedCompany = {...company, _id: res.insertedId}
    setCompany(savedCompany);
    setShowForm(false);
    toast.success("Company has been created")

  }
} catch (error) {
  console.error(error);

  setErrors((prev) => ({
    ...prev,
    submit: "Failed to save company",
  }));
}

    setCompany(companyData);
    setShowForm(false);
  };

  // ==========================
  // COMPANY EXISTS
  // ==========================
  if (company?._id && !showForm) {
    return (
      <div className="max-w-5xl mx-auto p-6">
        <div className="bg-[#121214] border border-zinc-800 rounded-xl overflow-hidden">

          <div className="p-8">
            <div className="flex flex-col md:flex-row gap-6">

              <Image
                src={company.logoUrl}
                alt="Company Logo"
                width={100}
                height={100}
                className="w-24 h-24 rounded-xl object-cover border border-zinc-700"
              />

              <div className="flex-1">

                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-3xl font-bold text-white">
                    {company.companyName}
                  </h1>

                  <Chip
                    color="warning"
                    size="sm"
                    variant="soft"
                  >
                    Pending
                  </Chip>
                </div>

                <p className="text-zinc-400 mt-2 capitalize">
                  {company.industry}
                </p>

                <div className="mt-5 space-y-2 text-zinc-300">

                  <p>
                    🌐 {company.website}
                  </p>

                  <p>
                    📍 {company.location}
                  </p>

                  <p>
                    👥 {company.employeeCount}
                  </p>

                </div>
              </div>
            </div>

            <div className="border-t border-zinc-800 mt-8 pt-6">
              <h3 className="font-semibold text-white mb-3">
                Company Description
              </h3>

              <p className="text-zinc-400">
                {company.description}
              </p>
            </div>

            <div className="flex justify-end mt-8">
              <Button
                variant="bordered"
                onClick={() => setShowForm(true)}
              >
                Edit Company
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================
  // EMPTY STATE
  // ==========================
  if (!showForm) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-[#121214] border border-zinc-800 rounded-xl p-12 text-center">

          <div className="text-6xl mb-5">
            🏢
          </div>

          <h2 className="text-2xl font-semibold text-white">
            No Company Registered Yet
          </h2>

          <p className="text-zinc-400 mt-3 max-w-lg mx-auto">
            Register your company profile to start posting jobs,
            reviewing applicants, and building your employer brand.
          </p>

          <Button
            className="mt-6 bg-white text-black"
            onClick={() => setShowForm(true)}
          >
            Register Company
          </Button>
        </div>
      </div>
    );
  }

  // ==========================
  // REGISTER FORM
  // ==========================
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-[#121214] border border-zinc-800 rounded-xl p-8">

        <div className="border-b border-zinc-800 pb-6 mb-8">
          <h1 className="text-2xl font-semibold text-white">
            Register Company
          </h1>

          <p className="text-zinc-400 text-sm mt-1">
            Create your company profile to start hiring.
          </p>
        </div>

        <Form
          onSubmit={handleSubmit}
          validationErrors={errors}
          className="space-y-6"
        >
          <Fieldset className="space-y-6">

            <div className="grid md:grid-cols-2 gap-6">

              <TextField
                name="companyName"
                isInvalid={!!errors.companyName}
              >
                <Label>Company Name</Label>
                <Input
                  placeholder="Acme Corp"
                  className={textInputClass}
                />
                <FieldError>{errors.companyName}</FieldError>
              </TextField>

              <Select name="industry">
                <Label>Industry</Label>

                <Select.Trigger className={triggerClasses}>
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>

                <Select.Popover className={popoverClasses}>
                  <ListBox>
                    <ListBox.Item id="technology">
                      Technology
                    </ListBox.Item>

                    <ListBox.Item id="finance">
                      Finance
                    </ListBox.Item>

                    <ListBox.Item id="healthcare">
                      Healthcare
                    </ListBox.Item>

                    <ListBox.Item id="education">
                      Education
                    </ListBox.Item>
                  </ListBox>
                </Select.Popover>
              </Select>
            </div>

            <div className="grid md:grid-cols-2 gap-6">

              <TextField
                name="website"
                isInvalid={!!errors.website}
              >
                <Label>Website</Label>

                <Input
                  placeholder="https://company.com"
                  className={textInputClass}
                />

                <FieldError>{errors.website}</FieldError>
              </TextField>

              <TextField
                name="location"
                isInvalid={!!errors.location}
              >
                <Label>Location</Label>

                <div className="relative">
                  <Globe
                    className="absolute left-3 top-4 text-zinc-500"
                    size={16}
                  />

                  <Input
                    placeholder="City, Country"
                    className={`${textInputClass} pl-10`}
                  />
                </div>

                <FieldError>{errors.location}</FieldError>
              </TextField>
            </div>

            <div className="grid md:grid-cols-2 gap-6">

              <Select name="employeeCount">
                <Label>Employee Count</Label>

                <Select.Trigger className={triggerClasses}>
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>

                <Select.Popover className={popoverClasses}>
                  <ListBox>
                    <ListBox.Item id="1-10">
                      1-10 Employees
                    </ListBox.Item>

                    <ListBox.Item id="11-50">
                      11-50 Employees
                    </ListBox.Item>

                    <ListBox.Item id="51-200">
                      51-200 Employees
                    </ListBox.Item>

                    <ListBox.Item id="201-500">
                      201-500 Employees
                    </ListBox.Item>

                    <ListBox.Item id="500+">
                      500+ Employees
                    </ListBox.Item>
                  </ListBox>
                </Select.Popover>
              </Select>

            <div>
  <Label className="text-zinc-400 text-sm mb-2 block">
    Company Logo
  </Label>

  <label
    htmlFor="logo"
    className="flex items-center gap-4 border border-dashed border-zinc-700 rounded-lg p-4 bg-[#1c1c1e] cursor-pointer hover:bg-[#242426] transition"
  >
    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-zinc-800 overflow-hidden">
      {logoUrl ? (
        <img
          src={logoUrl}
          alt="Logo"
          className="w-full h-full object-cover"
        />
      ) : (
        <ArrowUpFromLine size={18} />
      )}
    </div>

    <div>
      <p className="text-sm text-white">
        {isUploading
          ? "Uploading..."
          : "Upload Image"}
      </p>

      <p className="text-xs text-zinc-500">
        PNG, JPG up to 5MB
      </p>
    </div>
  </label>

  <input
    id="logo"
    type="file"
    accept="image/*"
    hidden
    onChange={(e) => {
      const file = e.target.files?.[0];

      if (file) {
        handleLogoUpload(file);
      }
    }}
  />

  {logoUrl && (
    <p className="text-xs text-emerald-400 mt-2">
      Upload successful
    </p>
  )}

  {errors.logo && (
    <p className="text-danger text-xs mt-1">
      {errors.logo}
    </p>
  )}
</div>
            </div>

            <TextField
              name="description"
              isInvalid={!!errors.description}
            >
              <Label>Description</Label>

              <TextArea
                rows={5}
                className={textAreaClass}
                placeholder="Tell us about your company..."
              />

              <FieldError>
                {errors.description}
              </FieldError>
            </TextField>

          </Fieldset>

          <div className="flex justify-end gap-3 border-t border-zinc-800 pt-6">
            <Button
              variant="bordered"
              onPress={() => setShowForm(false)}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              className="bg-white text-black"
            >
              Register Company
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
}