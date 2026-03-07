/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useToast } from "@/hooks/useToast";
import { useApp } from "@/store/AppContext";
import {
  useUpdateProfileMutation,
  useUserStatsMutation,
} from "@/utils/mutations";
import { useFormik } from "formik";
import {
  ArrowLeft,
  Calendar,
  Camera,
  Edit3,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Save,
  User,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import * as Yup from "yup";
// import { User } from '../../../types/Types';
import Header from "@/components/dashboard/Header";
import Sidebar from "@/components/dashboard/Sidebar";
import UpdateProfileLoader from "@/components/loaders/UpdateProfileLoader";
import { useRouter } from "next/navigation";
import UpdatePasswordDialog from "@/components/dashboard/UpdatePasswordDialog";
import CreateCategoryDialog from "@/components/dashboard/CreateCategoryDialog";

interface ProfileFormData {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  dateOfBirth: string;
  email: string;
  gender: string;
  instagram: string;
  linkedin: string;
  profilePicture: File | null;
  bio: string;
  location: string;
}

interface SocialLink {
  platform: string;
  username: string;
  url: string;
  icon: React.ElementType;
}

const socialPlatforms = [
  {
    name: "instagram",
    placeholder: "@username",
    icon: Instagram,
    color: "from-pink-500 to-purple-500",
  },
  {
    name: "linkedin",
    placeholder: "username",
    icon: Linkedin,
    color: "from-blue-500 to-blue-600",
  },
];

const validationSchema = Yup.object({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  phoneNumber: Yup.string(),
  dateOfBirth: Yup.string(),
  gender: Yup.string(),
  bio: Yup.string(),
  location: Yup.string(),
  instagram: Yup.string(),
  linkedin: Yup.string(),
});

// const getUserData = (user: any) => {
//   if (!user) return null;
//   return typeof user === 'string' ? JSON.parse(user) : user;
// };

export default function ProfilePage() {
  const {
    user,
    updateUser,
    handleLogout,
    handleSettings,
    setShowSettings,
    showSettings,
  } = useApp();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [previewImage, setPreviewImage] = useState<string>("");
  const [showNewLinkForm, setShowNewLinkForm] = useState(false);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [tempSocialLinks, setTempSocialLinks] = useState<SocialLink[]>([]);
  const [showCreateCategory, setShowCreateCategory] = useState(false);
  const [stats, setStats] = useState({
    totalVaultItems: 0,
    securityScore: 0,
    accountAge: { value: 0, unit: "" },
  });
  const [newLink, setNewLink] = useState({
    platform: "",
    username: "",
    url: "",
  });

  const updateProfileMutation = useUpdateProfileMutation();
  const userStatsMutation = useUserStatsMutation();

  const router = useRouter();
  const userData = user;

  // console.log("userData", userData);

  const formik = useFormik<ProfileFormData>({
    initialValues: {
      firstName: userData?.firstName || "",
      lastName: userData?.lastName || "",
      email: userData?.email || "",
      phoneNumber: userData?.phoneNumber || "",
      dateOfBirth: userData?.dateOfBirth
        ? new Date(userData.dateOfBirth).toISOString().split("T")[0]
        : "",
      gender: userData?.gender || "",
      bio: userData?.bio || "",
      location: userData?.location || "",
      instagram: userData?.socialLinks?.instagram || "",
      linkedin: userData?.socialLinks?.linkedin || "",
      profilePicture: null,
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const formData = new FormData();

        formData.append("firstName", values.firstName);
        formData.append("lastName", values.lastName);

        if (values.phoneNumber) {
          formData.append("phoneNumber", values.phoneNumber);
        }
        if (values.dateOfBirth) {
          formData.append("dateOfBirth", values.dateOfBirth);
        }
        if (values.gender) {
          formData.append("gender", values.gender);
        }
        if (values.bio) {
          formData.append("bio", values.bio);
        }
        if (values.location) {
          formData.append("location", values.location);
        }
        if (values.profilePicture) {
          formData.append("profilePicture", values.profilePicture);
        }

        // Add social links
        tempSocialLinks.forEach((link) => {
          if (link.platform === "instagram") {
            formData.append("instagram", link.username);
          } else if (link.platform === "linkedin") {
            formData.append("linkedin", link.username);
          }
        });

        const result = await updateProfileMutation.mutateAsync(formData);
        // console.log("resultt", result);

        if (result?.user) {
          const validatedUser = {
            ...result.user,
            gender: result.user.gender,
          };
          updateUser(validatedUser);
          toast({
            title: "Success",
            description: "Profile updated successfully",
          });
          setIsEditing(false);
        }
      } catch (error) {
        console.error("Error updating profile:", error);
        toast({
          title: "Error",
          description:
            error instanceof Error ? error.message : "Failed to update profile",
          variant: "destructive",
        });
      }
    },
  });

  useEffect(() => {
    if (user) {
      // console.log("userDAta", user);
      formik.setValues(
        {
          firstName: userData?.firstName || "",
          lastName: userData?.lastName || "",
          phoneNumber: userData?.phoneNumber || "",
          email: userData?.email || "",
          dateOfBirth: userData?.dateOfBirth
            ? new Date(userData.dateOfBirth).toISOString().split("T")[0]
            : "",
          gender: userData?.gender || "",
          bio: userData?.bio || "",
          location: userData?.location || "",
          instagram: userData?.socialLinks?.instagram || "",
          linkedin: userData?.socialLinks?.linkedin || "",
          profilePicture: null,
        },
        false
      ); // Use false to prevent validation on value changes

      // Initialize social links
      const links: SocialLink[] = [];
      if (userData?.socialLinks?.instagram) {
        links.push({
          platform: "instagram",
          username: userData.socialLinks.instagram,
          url: `https://instagram.com/${userData.socialLinks.instagram}`,
          icon: Instagram,
        });
      }
      if (userData?.socialLinks?.linkedin) {
        links.push({
          platform: "linkedin",
          username: userData.socialLinks.linkedin,
          url: `https://linkedin.com/in/${userData.socialLinks.linkedin}`,
          icon: Linkedin,
        });
      }
      setSocialLinks(links);
      setTempSocialLinks(links);
    }
  }, [user]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const statsData = await userStatsMutation.mutateAsync();
        // console.log("statsData", statsData);

        setStats(statsData);
      } catch (error) {
        console.error("Error fetching stats:", error);
        toast({
          title: "Error",
          description: "Failed to fetch user stats",
          variant: "destructive",
        });
      }
    };

    fetchStats();
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      formik.setFieldValue("profilePicture", file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    formik.handleSubmit();
  };

  const handleCancel = () => {
    if (user) {
      formik.setValues({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        phoneNumber: user.phoneNumber || "",
        email: user.email || "",
        dateOfBirth: user.dateOfBirth
          ? new Date(user.dateOfBirth).toISOString().split("T")[0]
          : "",
        gender: user.gender || "",
        instagram: user.socialLinks?.instagram || "",
        linkedin: user.socialLinks?.linkedin || "",
        profilePicture: null,
        bio: "",
        location: "",
      });
      setTempSocialLinks(socialLinks);
      setPreviewImage("");
    }
    setIsEditing(false);
  };
  const getInitials = () => {
    if (!user) return "";
    return `${userData?.firstName?.charAt(0)}${userData?.lastName?.charAt(
      0
    )}`.toUpperCase();
  };

  const formatDate = (date?: string) => {
    if (!date) return "Not set";
    return new Date(date).toLocaleDateString();
  };

  const addSocialLink = () => {
    if (!newLink.platform || !newLink.username) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const platform = socialPlatforms.find((p) => p.name === newLink.platform);
    if (!platform) return;

    const link: SocialLink = {
      ...newLink,
      url: newLink.url || `https://${newLink.platform}.com/${newLink.username}`,
      icon: platform.icon,
    };

    setTempSocialLinks([...tempSocialLinks, link]);
    setShowNewLinkForm(false);
    setNewLink({ platform: "", username: "", url: "" });
  };

  const removeSocialLink = (index: number) => {
    const newLinks = [...tempSocialLinks];
    newLinks.splice(index, 1);
    setTempSocialLinks(newLinks);
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
        <Header isAddPassShow={false} />
        <div className="flex h-[100vh] pt-16">
          <Sidebar
            onLogout={handleLogout}
            onSettings={handleSettings}
            onCreateCategory={() => setShowCreateCategory(true)}
          />
          <main className="flex-1  overflow-y-auto">
            <div className="flex-1 overflow-y-auto">
              <div className="mx-auto max-w-6xl px-4 py-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-4">
                    <button
                      className="p-2 hover:bg-white/10 rounded-full transition-colors"
                      onClick={() => router.back()}
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                      <h1 className="text-xl font-bold">Profile</h1>
                      <p className="text-sm text-gray-400">
                        Manage your account details
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {isEditing ? (
                      <>
                        <button
                          onClick={handleCancel}
                          className="p-2 hover:bg-red-500/20 text-red-400 rounded-full transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                        <button
                          onClick={handleSave}
                          className="bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-2 rounded-full hover:shadow-lg transition-all flex items-center space-x-2 cursor-pointer"
                        >
                          <Save className="w-4 h-4" />
                          <span>Save</span>
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setIsEditing(true)}
                        className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-full hover:shadow-lg transition-all cursor-pointer flex items-center space-x-2"
                      >
                        <Edit3 className="w-4 h-4" />
                        <span>Edit</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 py-4 space-y-8">
              {/* Profile Header */}
              <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-8">
                <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                  {/* Profile Picture */}
                  <div className="relative group">
                    <div className="w-32 h-32 rounded-full overflow-hidden bg-gradient-to-r from-purple-500 to-pink-500 p-1">
                      <div className="w-full h-full rounded-full overflow-hidden bg-gray-800 flex items-center justify-center">
                        {(
                          isEditing
                            ? previewImage
                            : typeof user === "string"
                            ? JSON.parse(user)?.profilePicture
                            : user?.profilePicture
                        ) ? (
                          <Image
                            src={
                              previewImage ||
                              (typeof user === "string"
                                ? JSON.parse(user)?.profilePicture
                                : user?.profilePicture) ||
                              ""
                            }
                            width={128}
                            height={128}
                            alt="user img"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-4xl font-bold text-white">
                            {getInitials()}
                          </span>
                        )}
                      </div>
                    </div>

                    {isEditing && (
                      <label className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                        <Camera className="w-8 h-8 text-white" />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>

                  {/* Basic Info */}
                  <div className="flex-1 text-center md:text-left space-y-4">
                    <div>
                      {isEditing ? (
                        <div className="space-y-3">
                          <div className="flex flex-col sm:flex-row gap-3">
                            <input
                              type="text"
                              value={formik.values.firstName}
                              onChange={formik.handleChange}
                              name="firstName"
                              className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                              placeholder="First Name"
                            />
                            <input
                              type="text"
                              value={formik.values.lastName}
                              onChange={formik.handleChange}
                              name="lastName"
                              className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                              placeholder="Last Name"
                            />
                          </div>
                          <textarea
                            value={formik.values.bio}
                            onChange={formik.handleChange}
                            name="bio"
                            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                            placeholder="Tell us about yourself..."
                            rows={3}
                          />
                        </div>
                      ) : (
                        <>
                          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            {user?.firstName} {user?.lastName}
                          </h2>
                          <p className="text-gray-300 mt-2 leading-relaxed">
                            {user?.bio || "No bio provided"}
                          </p>
                        </>
                      )}
                    </div>

                    {/* Quick Stats */}
                    {/* userStatsMutation?.isPending */}
                    <div className="flex justify-center md:justify-start space-x-6 text-sm">
                      {/* Passwords */}
                      <div className="text-center">
                        <div className="h-7 w-10 mx-auto mb-1">
                          {userStatsMutation?.isPending ? (
                            <div className="h-full w-full bg-gray-600 rounded animate-pulse" />
                          ) : (
                            <div className="text-2xl font-bold text-purple-400">
                              {stats.totalVaultItems}
                            </div>
                          )}
                        </div>
                        <div className="text-gray-400">Passwords</div>
                      </div>

                      {/* Security Score */}
                      <div className="text-center">
                        <div className="h-7 w-12 mx-auto mb-1">
                          {userStatsMutation?.isPending ? (
                            <div className="h-full w-full bg-gray-600 rounded animate-pulse" />
                          ) : (
                            <div className="text-2xl font-bold text-green-400">
                              {stats.securityScore}%
                            </div>
                          )}
                        </div>
                        <div className="text-gray-400">Security Score</div>
                      </div>

                      {/* MyVault User */}
                      <div className="text-center">
                        <div className="h-7 w-14 mx-auto mb-1">
                          {userStatsMutation?.isPending ? (
                            <div className="h-full w-full bg-gray-600 rounded animate-pulse" />
                          ) : (
                            <div className="text-2xl font-bold text-blue-400">
                              {stats.accountAge.value}
                              {stats.accountAge.unit}
                            </div>
                          )}
                        </div>
                        <div className="text-gray-400">MyVault User</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Information */}
              <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-8 mt-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <User className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold">Personal Information</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">
                      Email Address
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        defaultValue={formik.values.email}
                        //   onChange={formik.handleChange}
                        name="email"
                        readOnly={true}
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    ) : (
                      <div className="flex items-center space-x-3 bg-white/5 rounded-lg px-4 py-3">
                        <Mail className="w-5 h-5 text-gray-400" />
                        <span>{user?.email || "Not specified"}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">
                      Phone Number
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={formik.values.phoneNumber}
                        onChange={formik.handleChange}
                        name="phoneNumber"
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    ) : (
                      <div className="flex items-center space-x-3 bg-white/5 rounded-lg px-4 py-3">
                        <Phone className="w-5 h-5 text-gray-400" />
                        <span>{user?.phoneNumber || "Not specified"}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">
                      Date of Birth
                    </label>
                    {isEditing ? (
                      <input
                        type="date"
                        value={formik.values.dateOfBirth}
                        onChange={formik.handleChange}
                        name="dateOfBirth"
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    ) : (
                      <div className="flex items-center space-x-3 bg-white/5 rounded-lg px-4 py-3">
                        <Calendar className="w-5 h-5 text-gray-400" />
                        <span>
                          {formatDate(user?.dateOfBirth) || "Not specified"}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">Gender</label>
                    {isEditing ? (
                      <select
                        value={formik.values.gender}
                        onChange={formik.handleChange}
                        name="gender"
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                      >
                        <option value="" className="bg-gray-800">
                          Select
                        </option>
                        <option value="male" className="bg-gray-800">
                          Male
                        </option>
                        <option value="female" className="bg-gray-800">
                          Female
                        </option>
                        <option value="other" className="bg-gray-800">
                          Other
                        </option>
                        <option
                          value="prefer-not-to-say"
                          className="bg-gray-800"
                        >
                          Prefer not to say
                        </option>
                      </select>
                    ) : (
                      <div className="flex items-center space-x-3 bg-white/5 rounded-lg px-4 py-3">
                        <User className="w-5 h-5 text-gray-400" />
                        <span className="capitalize">
                          {user?.gender?.replace("-", " ") || "Not specified"}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm text-gray-400">Location</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formik.values.location}
                        onChange={formik.handleChange}
                        name="location"
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                        placeholder="City, State, Country"
                      />
                    ) : (
                      <div className="flex items-center space-x-3 bg-white/5 rounded-lg px-4 py-3">
                        <MapPin className="w-5 h-5 text-gray-400" />
                        <span>{user?.location || "Not specified"}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Social Links */}
              {/* <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold">Social Links</h2>
                  {isEditing && (
                    <button
                      onClick={() => setShowNewLinkForm(!showNewLinkForm)}
                      className="text-purple-400 hover:underline"
                    >
                      {showNewLinkForm ? "Cancel" : "Add New Link"}
                    </button>
                  )}
                </div>

                {showNewLinkForm && isEditing && (
                  <div className="mb-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-300">
                          Platform
                        </label>
                      <select
                        value={newLink.platform}
                        onChange={(e) =>
                          setNewLink({ ...newLink, platform: e.target.value })
                        }
                        className="mt-1 block w-full bg-transparent border-b border-gray-700 focus:border-purple-500 focus:ring-0 text-white"
                      >
                        <option className="text-black" value="">Select a platform</option>
                        {socialPlatforms.map((platform) => (
                          <option key={platform.name} value={platform.name} className="text-black">
                            {platform.name.charAt(0).toUpperCase() + platform.name.slice(1)}
                          </option>
                        ))}
                      </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-300">
                          Username
                        </label>
                        <input
                          type="text"
                          value={newLink.username}
                          onChange={(e) =>
                            setNewLink({ ...newLink, username: e.target.value })
                          }
                          className="mt-1 block w-full bg-transparent border-b border-gray-700 focus:border-purple-500 focus:ring-0 text-white"
                          placeholder="Enter your username"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-300">
                          URL (optional)
                        </label>
                        <input
                          type="url"
                          value={newLink.url}
                          onChange={(e) =>
                            setNewLink({ ...newLink, url: e.target.value })
                          }
                          className="mt-1 block w-full bg-transparent border-b border-gray-700 focus:border-purple-500 focus:ring-0 text-white"
                          placeholder="https://example.com"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end mt-4">
                      <button
                        onClick={addSocialLink}
                        className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-full hover:shadow-lg transition-all flex items-center space-x-2"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add Link</span>
                      </button>
                    </div>
                  </div>
                )}

                {tempSocialLinks.length === 0 ? (
                  <p className="text-center text-gray-400 py-4">
                    No social links added yet.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {tempSocialLinks.map((link, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between bg-black/30 p-4 rounded-lg"
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-8 h-8 rounded-full overflow-hidden flex items-center justify-center`}
                          >
                            <link.icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white">
                              {link.username}
                            </p>
                            <p className="text-xs text-gray-400">{link.url}</p>
                          </div>
                        </div>
                        {isEditing && (
                          <button
                            onClick={() => removeSocialLink(index)}
                            className="text-red-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div> */}

              {/* Account Settings */}
              {!isEditing && (
                <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-8">
                  <h2 className="text-lg font-bold mb-4">Account Settings</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-300">
                        Email
                      </label>
                      <p className="mt-1 text-lg font-semibold">
                        {user?.email}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-300">
                        Joined Date
                      </label>
                      <p className="mt-1 text-lg font-semibold">
                        {formatDate(user?.createdAt)}
                      </p>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-sm font-medium text-gray-300">
                        Password
                      </label>
                      <div className="flex items-center justify-between bg-black/20 p-4 rounded-lg">
                        <p className="text-sm text-gray-400">********</p>
                        <button
                          className="text-purple-400 hover:underline"
                          onClick={handleSettings}
                        >
                          Change Password
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Delete Account */}
              {/* {
                !isEditing && 

              <div className="bg-red-900/50 backdrop-blur-xl rounded-2xl border border-white/10 p-8">
                <h2 className="text-lg font-bold mb-4">Danger Zone</h2>
                <p className="text-sm text-gray-400 mb-4">
                  Once you delete your account, there is no going back. Please
                  be certain.
                </p>
                <button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition-colors">
                  Delete Account
                </button>
              </div>
            } */}
            </div>
          </main>
        </div>
      </div>
      {updateProfileMutation.isPending && <UpdateProfileLoader />}
      <UpdatePasswordDialog
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />

      <CreateCategoryDialog
        isOpen={showCreateCategory}
        onClose={() => setShowCreateCategory(false)}
      />
    </>
  );
}
