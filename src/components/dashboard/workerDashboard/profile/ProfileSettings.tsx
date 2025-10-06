"use client";

import { z } from "zod";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import Image from "next/image";
import Title from "@/components/shared/ui/title/Title";
import Container from "@/components/shared/container/Container";
import { PlusCircleIcon } from "lucide-react";
import { RiDeleteBin2Line } from "react-icons/ri";

const formSchema = z.object({
  available: z.boolean(),
  bio: z.string().min(1, { message: "Bio is required" }),
  education: z.array(
    z.object({
      institute: z.string().min(1, { message: "Institute is required" }),
      degree: z.string().min(1, { message: "Degree is required" }),
      start: z.string().min(1, { message: "Start date is required" }),
      end: z.string().min(1, { message: "End date is required" }),
    })
  ),
  skills: z.array(
    z.object({
      name: z.string().min(1, { message: "Skill is required" }),
    })
  ),
  locations: z.array(
    z.object({
      name: z.string().min(1, { message: "Location is required" }),
    })
  ),
});

type FormData = z.infer<typeof formSchema>;

export default function ProfileSettings() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      available: true,
      bio: "",
      education: [
        {
          institute: "e.g. Oxford University, Dhaka",
          degree: "e.g. Bachelor of Science",
          start: "e.g. June, 2021",
          end: "e.g. June, 2025",
        },
      ],
      skills: [{ name: "Interior Design" }, { name: "Home Decor" }],
      locations: [{ name: "San Francisco Bay Area, CA" }],
    },
  });

  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray<FormData, "education">({
    control,
    name: "education",
  });

  const {
    fields: skillFields,
    append: appendSkill,
    remove: removeSkill,
  } = useFieldArray<FormData, "skills">({
    control,
    name: "skills",
  });

  const {
    fields: locationFields,
    append: appendLocation,
    remove: removeLocation,
  } = useFieldArray<FormData, "locations">({
    control,
    name: "locations",
  });

  const [newSkill, setNewSkill] = useState("");
  const [newLocation, setNewLocation] = useState("");

  const [galleryImages, setGalleryImages] = useState<string[]>([]);

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      appendSkill({ name: newSkill.trim() });
      setNewSkill("");
    }
  };

  const handleAddLocation = () => {
    if (newLocation.trim()) {
      appendLocation({ name: newLocation.trim() });
      setNewLocation("");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newPreviews = Array.from(files).map((file) =>
        URL.createObjectURL(file)
      );
      setGalleryImages((prev) => [...prev, ...newPreviews]);
    }
  };

  const handleRemoveImage = (index: number) => {
    setGalleryImages((prev) => {
      const newImages = prev.filter((_, i) => i !== index);
      // Optional: Revoke the object URL to free memory
      URL.revokeObjectURL(prev[index]);
      return newImages;
    });
  };

  const onSubmit = (data: FormData) => {
    console.log(data);
    // Handle submission logic here, e.g., API integration
    // Gallery images can be uploaded separately
  };

  return (
    <div className="min-h-screen lg:p-8 p-0 text-gray-900">
      <Container>
        <Title className="text-start">প্রোফাইল</Title>
        <h1 className="mt-3">
          আপনার সম্পর্কে তথ্য দিন, কাজের নমুনা শেয়ার করুন এবং দক্ষতা যুক্ত করে
          প্রোফাইলকে সম্পূর্ণ করুন।
        </h1>
        <div className="mt-11">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Availability Badge */}
            <div className="bg-white rounded-lg p-4 border border-strok">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="font-semibold text-base">
                    Availability Badge
                  </h2>
                  <p className="text-xs text-gray-600">
                    Let clients know if you&apos;re available for new work.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    {...register("available")}
                  />
                  <div className="lg:w-11 w-12 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute lg:after:top-0.5 after:top-2.5  lg:after:left-[2px] after:left-[-2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  <span className="ml-3 text-sm font-medium text-gray-900">
                    Available for hire
                  </span>
                </label>
              </div>
            </div>

            {/* About You */}
            <div className="bg-white rounded-lg p-4 border border-strok">
              <h2 className="font-semibold text-base">About You</h2>
              <p className="text-xs text-gray-600">
                This information will be displayed publicly on your profile.
              </p>
              <div className="mt-4">
                <label className="block text-xs font-medium">Bio</label>
                <textarea
                  {...register("bio")}
                  placeholder="Write a short bio to introduce yourself to clients.."
                  className="mt-1 w-full h-24 p-2 border border-strok rounded-md text-sm resize-none focus:outline-none focus:ring-1 focus:ring-green-500"
                />
                {errors.bio && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.bio.message}
                  </p>
                )}
                <p className="text-xs text-gray-600 mt-2">
                  A good bio includes your experience, skills, and what makes
                  you a great worker.
                </p>
              </div>
            </div>

            {/* Education */}
            <div className="bg-white rounded-lg p-4 border border-strok">
              <h2 className="font-semibold text-base">Education</h2>
              <p className="text-xs text-gray-600">
                Add your academic background to build credibility.
              </p>
              {educationFields.map((field, index) => (
                <div key={field.id} className="mt-4 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      placeholder="Institute"
                      className="p-2 border border-strok rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
                      {...register(`education.${index}.institute`)}
                    />
                    <input
                      placeholder="Degree"
                      className="p-2 border border-strok rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
                      {...register(`education.${index}.degree`)}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      placeholder="Start"
                      className="p-2 border border-strok rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
                      {...register(`education.${index}.start`)}
                    />
                    <input
                      placeholder="End"
                      className="p-2 border border-strok rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
                      {...register(`education.${index}.end`)}
                    />
                  </div>
                  {errors.education?.[index]?.institute && (
                    <p className="text-red-500 text-xs">
                      {errors.education[index]?.institute?.message}
                    </p>
                  )}
                  {errors.education?.[index]?.degree && (
                    <p className="text-red-500 text-xs">
                      {errors.education[index]?.degree?.message}
                    </p>
                  )}
                  {errors.education?.[index]?.start && (
                    <p className="text-red-500 text-xs">
                      {errors.education[index]?.start?.message}
                    </p>
                  )}
                  {errors.education?.[index]?.end && (
                    <p className="text-red-500 text-xs">
                      {errors.education[index]?.end?.message}
                    </p>
                  )}
                  {educationFields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeEducation(index)}
                      className="text-red-500 text-xs"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  appendEducation({
                    institute: "",
                    degree: "",
                    start: "",
                    end: "",
                  })
                }
                className="mt-4 text-green-600 flex items-center text-xs"
              >
                <span className="w-5 h-5  mr-1 flex items-center justify-center text-green-600 text-xs">
                  <PlusCircleIcon />
                </span>
                Add Education
              </button>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-lg p-4 border border-strok">
              <h2 className="font-semibold text-base">Skills</h2>
              <p className="text-xs text-gray-600">
                Showcase your professional skills to attract clients.
              </p>
              <div className="mt-4 flex flex-wrap gap-1">
                {skillFields.map((field, index) => (
                  <div
                    key={field.id}
                    className="inline-flex items-center bg-transparent text-sm text-green-600"
                  >
                    {field.name}
                    <button
                      type="button"
                      onClick={() => removeSkill(index)}
                      className="ml-1 text-gray-500"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center">
                <input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="e.g. Project Management"
                  className="flex-1 p-2 border border-strok rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="ml-2 bg-white text-black px-3 py-2 rounded-md border border-strok text-sm flex gap-0.5 items-center"
                >
                  {" "}
                  <span className="w-5 h-5  mr-1 flex items-center justify-center text-green-600 text-xs">
                    <PlusCircleIcon />
                  </span>
                  Add Skill
                </button>
              </div>
            </div>

            {/* Service Locations */}
            <div className="bg-white rounded-lg p-4 border border-strok">
              <h2 className="font-semibold text-base">Service Locations</h2>
              <p className="text-xs text-gray-600">
                Manage the places where you are available to work.
              </p>
              {locationFields.map((field, index) => (
                <div key={field.id} className="mt-2 flex items-center">
                  <div className="flex-1">
                    <input
                      className="w-full p-2 border border-strok rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
                      {...register(`locations.${index}.name`)}
                    />
                    {errors.locations?.[index]?.name && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.locations[index]?.name?.message}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeLocation(index)}
                    className="ml-2 text-gray-500 text-sm"
                  >
                    <RiDeleteBin2Line className="w-6 h-6" />
                  </button>
                </div>
              ))}
              <input
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                placeholder="Enter another service location"
                className="mt-2 w-full p-2 border border-strok rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
              />
              <button
                type="button"
                onClick={handleAddLocation}
                className="mt-2 text-green-600 flex items-center text-xs"
              >
                <span className="w-5 h-5  mr-1 flex items-center justify-center text-green-600 text-xs">
                  <PlusCircleIcon />
                </span>
                Add new location
              </button>
            </div>

            {/* Gallery */}
            <div className="bg-white rounded-lg p-4 border border-strok">
              <h2 className="font-semibold text-base">Gallery</h2>
              <p className="text-xs text-gray-600">
                Showcase your work by uploading photos.
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                {galleryImages.map((src, index) => (
                  <div key={index} className="relative w-60 h-60">
                    <Image
                      src={src}
                      alt={`Gallery ${index}`}
                      fill
                      className="object-cover rounded-md"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="absolute top-1 right-1 bg-secondary text-white text-xs w-5 h-5 flex items-center justify-center rounded-full shadow-md"
                    >
                      <RiDeleteBin2Line />
                    </button>
                  </div>
                ))}
                <label className="w-60 h-60 border-2 border-dashed border-strok rounded-md flex items-center justify-center cursor-pointer text-gray-500 text-xs">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  Add Photo
                </label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4">
              <button type="button" className="px-4 py-2 text-gray-600 text-sm">
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-yellow-400 text-black rounded-md text-sm"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </Container>
    </div>
  );
}
