"use client";

import type React from "react";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Download, Upload, CheckCircle, AlertCircle } from "lucide-react";
import { submitScholarshipApplication } from "@/app/actions/scholarship";

export default function ApplyPage() {
    const [activeTab, setActiveTab] = useState("details");
    const [isPending, startTransition] = useTransition();
    const [result, setResult] = useState<{
        success: boolean;
        message?: string;
        error?: string;
        referenceNumber?: string;
    } | null>(null);
    const [formData, setFormData] = useState({
        studentName: "",
        schoolLevel: "",
        school: "",
        currentlyInSchool: "",
        kcpeResults: "",
        parentName: "",
        parentOccupation: "",
        parentIncome: "",
        siblings: "",
        previousSponsor: "",
        lastTermFees: "",
        presentTermFees: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (formData: FormData) => {
        startTransition(() => {
            (async () => {
                const result = await submitScholarshipApplication(formData);
                setResult(result);

                if (result.success) {
                    // Reset form
                    setFormData({
                        studentName: "",
                        schoolLevel: "",
                        school: "",
                        currentlyInSchool: "",
                        kcpeResults: "",
                        parentName: "",
                        parentOccupation: "",
                        parentIncome: "",
                        siblings: "",
                        previousSponsor: "",
                        lastTermFees: "",
                        presentTermFees: "",
                    });
                    // Scroll to top to show success message
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }
            })();
        });
    };

    return (
        <>
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-16 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="mb-6 text-4xl font-bold md:text-5xl">
                        Apply for Sponsorship
                    </h1>
                    <p className="mx-auto mb-8 max-w-2xl text-lg">
                        We offer scholarships to bright and needy high school
                        students to help them achieve their academic potential.
                    </p>
                </div>
            </section>
            <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLScAVp2FvTrmJ4VTLR9txEG6vllV3vsCSYEAlhTz9WURdlAOGg/viewform?embedded=true"
                width="100%"
                height="1975"
                frameborder="0"
                marginheight="0"
                marginwidth="0"
            >
                Loading…
            </iframe>
            {/* Success/Error Message */}
            {result && (
                <section className="py-8">
                    <div className="container mx-auto px-4">
                        <div
                            className={`max-w-4xl mx-auto p-6 rounded-lg border-2 ${
                                result.success
                                    ? "bg-green-50 border-green-200 text-green-800"
                                    : "bg-red-50 border-red-200 text-red-800"
                            }`}
                        >
                            <div className="flex items-center gap-4">
                                {result.success ? (
                                    <CheckCircle className="h-8 w-8 flex-shrink-0" />
                                ) : (
                                    <AlertCircle className="h-8 w-8 flex-shrink-0" />
                                )}
                                <div>
                                    <h3 className="text-xl font-bold mb-2">
                                        {result.success
                                            ? "Application Submitted Successfully!"
                                            : "Application Error"}
                                    </h3>
                                    <p className="text-lg">
                                        {result.success
                                            ? result.message
                                            : result.error}
                                    </p>
                                    {result.referenceNumber && (
                                        <p className="mt-2 text-sm font-mono bg-white/50 px-3 py-1 rounded">
                                            Reference: {result.referenceNumber}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Application Information */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <Tabs
                        value={activeTab}
                        onValueChange={setActiveTab}
                        className="mx-auto max-w-4xl"
                    >
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="details">
                                Program Details
                            </TabsTrigger>
                            <TabsTrigger value="application">
                                Application Form
                            </TabsTrigger>
                        </TabsList>

                        {/* Program Details Tab */}
                        <TabsContent value="details">
                            <Card>
                                <CardHeader>
                                    <CardTitle>
                                        Bursary Program Details
                                    </CardTitle>
                                    <CardDescription>
                                        Information about our scholarship
                                        program
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div>
                                        <h3 className="mb-2 text-xl font-semibold">
                                            Application Timeline
                                        </h3>
                                        <p>
                                            Forms are usually picked in April of
                                            every year, but they can be picked
                                            any time in the year. Forms are
                                            filled and returned and they undergo
                                            assessment. The students who fit the
                                            criteria are put in a waiting list,
                                            as search of sponsors starts.
                                            Sponsorship is based on availability
                                            of sponsorship.
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="mb-2 text-xl font-semibold">
                                            Selection Process
                                        </h3>
                                        <p>
                                            We use a thorough screening process
                                            to identify these students and keep
                                            all the records for anyone who
                                            wishes to audit the programme. So
                                            far, 3 have finished successfully
                                            and one even attained C+ which is
                                            enough for university entry, but is
                                            pursuing their dream to do nursing.
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="mb-2 text-xl font-semibold">
                                            What We Provide
                                        </h3>
                                        <ul className="list-inside list-disc space-y-1">
                                            <li>
                                                Financial support for school
                                                fees
                                            </li>
                                            <li>Mentorship and guidance</li>
                                            <li>
                                                Academic support and monitoring
                                            </li>
                                            <li>
                                                Connection to a community of
                                                like-minded students
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="flex justify-end">
                                        <Button
                                            onClick={() =>
                                                setActiveTab("application")
                                            }
                                            className="bg-blue-600 hover:bg-blue-700"
                                        >
                                            Apply Now
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* Application Form Tab */}
                        <TabsContent value="application">
                            <Card>
                                <CardHeader>
                                    <CardTitle>
                                        Scholarship Application Form
                                    </CardTitle>
                                    <CardDescription>
                                        Fill out the form below to apply for a
                                        scholarship
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <form
                                        action={handleSubmit}
                                        className="space-y-6"
                                    >
                                        <div className="space-y-4">
                                            <div>
                                                <Label htmlFor="studentName">
                                                    Name of Student
                                                </Label>
                                                <Input
                                                    id="studentName"
                                                    name="studentName"
                                                    value={formData.studentName}
                                                    onChange={handleChange}
                                                    placeholder="Full name"
                                                    required
                                                    disabled={isPending}
                                                />
                                            </div>

                                            <div>
                                                <Label htmlFor="schoolLevel">
                                                    Level in School
                                                </Label>
                                                <Input
                                                    id="schoolLevel"
                                                    name="schoolLevel"
                                                    value={formData.schoolLevel}
                                                    onChange={handleChange}
                                                    placeholder="e.g., Form 2"
                                                    required
                                                    disabled={isPending}
                                                />
                                                <p className="mt-1 text-sm text-gray-500">
                                                    Attach latest academic
                                                    report
                                                </p>
                                            </div>

                                            <div>
                                                <Label htmlFor="school">
                                                    School
                                                </Label>
                                                <Input
                                                    id="school"
                                                    name="school"
                                                    value={formData.school}
                                                    onChange={handleChange}
                                                    placeholder="Current school name"
                                                    required
                                                    disabled={isPending}
                                                />
                                            </div>

                                            <div>
                                                <Label htmlFor="currentlyInSchool">
                                                    Are You Currently in School?
                                                </Label>
                                                <Input
                                                    id="currentlyInSchool"
                                                    name="currentlyInSchool"
                                                    value={
                                                        formData.currentlyInSchool
                                                    }
                                                    onChange={handleChange}
                                                    placeholder="Yes or No"
                                                    required
                                                    disabled={isPending}
                                                />
                                                <p className="mt-1 text-sm text-gray-500">
                                                    Please enter "Yes" or "No"
                                                </p>
                                            </div>

                                            <div>
                                                <Label htmlFor="kcpeResults">
                                                    K.C.P.E. Results
                                                </Label>
                                                <Input
                                                    id="kcpeResults"
                                                    name="kcpeResults"
                                                    value={formData.kcpeResults}
                                                    onChange={handleChange}
                                                    placeholder="e.g., 350 marks"
                                                    required
                                                    disabled={isPending}
                                                />
                                                <p className="mt-1 text-sm text-gray-500">
                                                    Attach results slip
                                                </p>
                                            </div>

                                            <div>
                                                <Label htmlFor="parentName">
                                                    Name of Parent(s) and
                                                    Contacts
                                                </Label>
                                                <Input
                                                    id="parentName"
                                                    name="parentName"
                                                    value={formData.parentName}
                                                    onChange={handleChange}
                                                    placeholder="Parent name and phone number"
                                                    required
                                                    disabled={isPending}
                                                />
                                                <p className="mt-1 text-sm text-gray-500">
                                                    Attach IDs; if any parent is
                                                    deceased, attach death
                                                    certificate
                                                </p>
                                            </div>

                                            <div>
                                                <Label htmlFor="parentOccupation">
                                                    Parent('s/') Occupation
                                                </Label>
                                                <Input
                                                    id="parentOccupation"
                                                    name="parentOccupation"
                                                    value={
                                                        formData.parentOccupation
                                                    }
                                                    onChange={handleChange}
                                                    placeholder="Parent occupation"
                                                    required
                                                    disabled={isPending}
                                                />
                                            </div>

                                            <div>
                                                <Label htmlFor="parentIncome">
                                                    How Much Do(es) The
                                                    Parent(s) Make Per Month?
                                                </Label>
                                                <Input
                                                    id="parentIncome"
                                                    name="parentIncome"
                                                    value={
                                                        formData.parentIncome
                                                    }
                                                    onChange={handleChange}
                                                    placeholder="Monthly income in KES"
                                                    required
                                                    disabled={isPending}
                                                />
                                                <p className="mt-1 text-sm text-gray-500">
                                                    Attach payslips if available
                                                </p>
                                            </div>

                                            <div>
                                                <Label htmlFor="siblings">
                                                    Does The Student Have Other
                                                    Siblings?
                                                </Label>
                                                <Textarea
                                                    id="siblings"
                                                    name="siblings"
                                                    value={formData.siblings}
                                                    onChange={handleChange}
                                                    placeholder="If yes, please provide names and school levels. If no, write 'No siblings'"
                                                    disabled={isPending}
                                                />
                                            </div>

                                            <div>
                                                <Label htmlFor="previousSponsor">
                                                    Who Has Been Paying Fees and
                                                    Why Can't They Pay Now?
                                                </Label>
                                                <Textarea
                                                    id="previousSponsor"
                                                    name="previousSponsor"
                                                    value={
                                                        formData.previousSponsor
                                                    }
                                                    onChange={handleChange}
                                                    placeholder="Explain previous sponsorship situation"
                                                    required
                                                    disabled={isPending}
                                                />
                                            </div>

                                            <div>
                                                <Label htmlFor="feesBalance">
                                                    Fees Balance
                                                </Label>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div>
                                                        <Label
                                                            htmlFor="lastTermFees"
                                                            className="text-sm font-normal"
                                                        >
                                                            Last Term
                                                        </Label>
                                                        <Input
                                                            id="lastTermFees"
                                                            placeholder="Amount in KES"
                                                            name="lastTermFees"
                                                            value={
                                                                formData.lastTermFees
                                                            }
                                                            onChange={
                                                                handleChange
                                                            }
                                                            disabled={isPending}
                                                        />
                                                    </div>

                                                    <div>
                                                        <Label
                                                            htmlFor="presentTermFees"
                                                            className="text-sm font-normal"
                                                        >
                                                            Present Term
                                                        </Label>
                                                        <Input
                                                            id="presentTermFees"
                                                            placeholder="Amount in KES"
                                                            name="presentTermFees"
                                                            value={
                                                                formData.presentTermFees
                                                            }
                                                            onChange={
                                                                handleChange
                                                            }
                                                            disabled={isPending}
                                                        />
                                                    </div>
                                                </div>
                                                <p className="mt-1 text-sm text-gray-500">
                                                    Attach receipts and fees
                                                    structure and/or fees
                                                    statement
                                                </p>
                                            </div>

                                            <div className="space-y-2">
                                                <Label>Upload Documents</Label>
                                                <div className="rounded-lg border border-dashed border-gray-300 p-6 text-center">
                                                    <Upload className="mx-auto h-8 w-8 text-gray-400" />
                                                    <p className="mt-2 text-sm text-gray-500">
                                                        Drag and drop files
                                                        here, or click to select
                                                        files
                                                    </p>
                                                    <p className="mt-1 text-xs text-gray-400">
                                                        (Academic reports, ID
                                                        copies, KCPE results,
                                                        etc.)
                                                    </p>
                                                    <Input
                                                        type="file"
                                                        className="mt-4 w-full"
                                                        multiple
                                                        disabled={isPending}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
                                            <a
                                                href="/uploads/general/form.pdf"
                                                download
                                            >
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    className="flex items-center gap-2 bg-transparent"
                                                >
                                                    <Download className="h-4 w-4" />{" "}
                                                    Download Form
                                                </Button>
                                            </a>
                                            <Button
                                                type="submit"
                                                disabled={isPending}
                                                className="bg-blue-600 hover:bg-blue-700"
                                            >
                                                {isPending ? (
                                                    <>
                                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                                        Submitting
                                                        Application...
                                                    </>
                                                ) : (
                                                    "Submit Application"
                                                )}
                                            </Button>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </section>
        </>
    );
}
