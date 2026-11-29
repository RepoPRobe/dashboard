"use client";

import Image from "next/image";
import { useSession } from "next-auth/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import AppHeader from "@/components/AppHeader";
import LoginButtons from "@/components/LoginButtons";
import SupportConfirmationDialog from "@/components/SupportConfirmationDialog";
import { Button } from "@/components/ui/button";
import { isDisposableEmail } from "@/lib/disposable-email";
import { ImagePlus, LoaderCircle, X } from "lucide-react";


const MAX_ATTACHMENTS = Number(process.env.NEXT_PUBLIC_MAX_ATTACHMENTS ?? 4);
const MAX_FILE_SIZE = Number(process.env.NEXT_PUBLIC_MAX_FILE_SIZE ?? 4 * 1024 * 1024);
const ACCEPTED_IMAGE_TYPES = process.env.NEXT_PUBLIC_ACCEPTED_IMAGE_TYPES?.split(',').map(type => type.trim()) ?? ["image/png", "image/jpeg"];

interface AttachmentDraft {
    file: File;
    previewUrl: string;
}

const getReadableSupportedImageTypes = () => {
    return ACCEPTED_IMAGE_TYPES.map(type => type.split('/')[1].toUpperCase()).toString().replace(',', ', ')
}

export default function SupportPage() {
    const { data: session, status: sessionStatus } = useSession();
    const [title, setTitle] = useState("");
    const [type, setType] = useState("bug");
    const [email, setEmail] = useState("");
    const [description, setDescription] = useState("");
    const [attachments, setAttachments] = useState<AttachmentDraft[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [submissionId, setSubmissionId] = useState<string | null>(null);
    const isSubmittingRef = useRef(false);
    const attachmentsRef = useRef(attachments);

    useEffect(() => {
        attachmentsRef.current = attachments;
    }, [attachments]);

    useEffect(() => () => {
        attachmentsRef.current.forEach(attachment => URL.revokeObjectURL(attachment.previewUrl));
    }, []);

    function addAttachments(files: FileList | null) {
        if (!files) return;
        const selected = Array.from(files);
        const validFiles: File[] = [];
        const validationMessages: string[] = [];

        for (const file of selected) {
            if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
                validationMessages.push(`${file.name} is not a supported image. Pick any one from ${getReadableSupportedImageTypes()}.`);
                continue;
            }
            if (file.size > MAX_FILE_SIZE) {
                validationMessages.push(`${file.name} exceeds the ${MAX_FILE_SIZE/1024/1024} MB per-image limit.`);
                continue;
            }
            validFiles.push(file);
        }

        const availableSlots = MAX_ATTACHMENTS - attachments.length;
        if (validFiles.length > availableSlots) {
            validationMessages.push(`You can attach up to ${MAX_ATTACHMENTS} images.`);
        }
        const additions = validFiles.slice(0, availableSlots).map(file => ({
            file,
            previewUrl: URL.createObjectURL(file),
        }));
        setErrorMessage(validationMessages.join(" "));
        if (additions.length > 0) {
            setAttachments(current => [...current, ...additions]);
        }
    }

    function removeAttachment(index: number) {
        setAttachments(current => {
            const removed = current[index];
            if (removed) URL.revokeObjectURL(removed.previewUrl);
            return current.filter((_, attachmentIndex) => attachmentIndex !== index);
        });
    }

    if (sessionStatus === "loading") {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 text-sm text-slate-600" role="status">
                Checking your account...
            </main>
        );
    }

    if (sessionStatus === "unauthenticated") {
        return (
            <div className="min-h-screen bg-slate-50 text-slate-900">
                <AppHeader currentPage="support" callbackUrl="/support" />
                <main className="flex justify-center px-5 py-16 sm:px-8 sm:py-20">
                    <section className="h-fit w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                        <h1 className="text-xl font-semibold">Sign in to contact support</h1>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                            Sign in with GitHub to submit a support request.
                        </p>
                        <LoginButtons callbackUrl="/support" className="mt-5" />
                    </section>
                </main>
            </div>
        );
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (isSubmittingRef.current || !session?.repoProbeAuthToken) return;
        if (isDisposableEmail(email)) {
            setErrorMessage("Please use a non-disposable email address.");
            return;
        }
        isSubmittingRef.current = true;
        setIsSubmitting(true);
        setErrorMessage("");

        try {
            const submissionData = new FormData();
            submissionData.append("title", title);
            submissionData.append("type", type);
            submissionData.append("email", email);
            submissionData.append("description", description);
            attachments.forEach((attachment) => {
                submissionData.append("attachments", attachment.file);
            });
            const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/support/submissions`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${session.repoProbeAuthToken}`,
                },
                body: submissionData,
            });
            const result = await response.json();
            if (!response.ok || !result.success || !result.submissionId) {
                throw new Error(result.message || "Unable to submit your request. Please try again.");
            }
            setSubmissionId(result.submissionId);
            setTitle("");
            setType("bug");
            setDescription("");
            setAttachments(current => {
                current.forEach(attachment => URL.revokeObjectURL(attachment.previewUrl));
                return [];
            });
            isSubmittingRef.current = false;
            setIsSubmitting(false);
        } catch (error) {
            setErrorMessage(error instanceof Error ? error.message : "Unable to submit your request. Please try again.");
            isSubmittingRef.current = false;
            setIsSubmitting(false);
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <AppHeader currentPage="support" callbackUrl="/support" />
            <main className="px-5 py-16 sm:px-8 sm:py-12">
                <div className="mx-auto max-w-3xl">
                    <header className="mb-8">
                        <p className="text-sm font-semibold text-indigo-600">Support</p>
                        <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">How can we help?</h1>
                        <p className="mt-1 max-w-2xl text-slate-600">
                            Report a problem, suggest a feature, or share feedback with us.
                        </p>
                    </header>

                    {!session?.repoProbeAuthToken ? (
                        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                            <h2 className="text-lg font-semibold">
                                Your session needs attention
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                Sign out and sign in again to restore your support access.
                            </p>
                        </section>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <label className="block text-sm font-medium text-slate-700">
                                    Title <span className="text-rose-600" aria-hidden="true">*</span>
                                    <input
                                        required
                                        minLength={3}
                                        maxLength={120}
                                        value={title}
                                        onChange={event => setTitle(event.target.value)}
                                        disabled={isSubmitting}
                                        placeholder="A short summary"
                                        className="mt-2 block h-11 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-50"
                                    />
                                </label>
                                <label className="block text-sm font-medium text-slate-700">
                                    Type <span className="text-rose-600" aria-hidden="true">*</span>
                                    <select
                                        required
                                        value={type}
                                        onChange={event => setType(event.target.value)}
                                        disabled={isSubmitting}
                                        className="mt-2 block h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-50"
                                    >
                                        <option value="bug">Bug report</option>
                                        <option value="feature">Feature request</option>
                                        <option value="feedback">General feedback</option>
                                    </select>
                                </label>
                            </div>

                            <label className="block text-sm font-medium text-slate-700">
                                Email <span className="text-rose-600" aria-hidden="true">*</span>
                                <input
                                    required
                                    type="email"
                                    maxLength={254}
                                    value={email}
                                    onChange={event => setEmail(event.target.value)}
                                    disabled={isSubmitting}
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    className="mt-2 block h-11 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-50"
                                />
                            </label>

                            <label className="block text-sm font-medium text-slate-700">
                                Description <span className="text-rose-600" aria-hidden="true">*</span>
                                <textarea
                                    required
                                    minLength={10}
                                    maxLength={5000}
                                    rows={7}
                                    value={description}
                                    onChange={event => setDescription(event.target.value)}
                                    disabled={isSubmitting}
                                    placeholder="Include what happened, what you expected, and any steps to reproduce it."
                                    className="mt-2 block w-full resize-y rounded-lg border border-slate-300 px-3 py-2.5 text-sm leading-6 text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-50"
                                />
                                <span className="mt-1 block text-right text-xs text-slate-500">{description.length}/5000</span>
                            </label>

                            <div>
                                <div className="flex flex-wrap items-end justify-between gap-2">
                                    <div>
                                        <p className="text-sm font-medium text-slate-700">Image attachments</p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {getReadableSupportedImageTypes()} & up to {MAX_ATTACHMENTS} images, {MAX_FILE_SIZE / 1024 / 1024} MB each.</p>
                                    </div>
                                    <label className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 ${isSubmitting || attachments.length >= MAX_ATTACHMENTS ? "pointer-events-none opacity-50" : ""}`}>
                                        <ImagePlus aria-hidden="true" className="h-4 w-4" />
                                        Add images
                                        <input
                                            type="file"
                                            accept={ACCEPTED_IMAGE_TYPES.toString()}
                                            multiple
                                            disabled={isSubmitting || attachments.length >= MAX_ATTACHMENTS}
                                            onChange={event => {
                                                addAttachments(event.target.files);
                                                event.currentTarget.value = "";
                                            }}
                                            className="sr-only"
                                        />
                                    </label>
                                </div>

                                {attachments.length > 0 && (
                                    <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                                        {attachments.map((attachment, index) => (
                                            <li key={`${attachment.file.name}-${attachment.previewUrl}`} className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                                                <Image
                                                    unoptimized
                                                    src={attachment.previewUrl}
                                                    alt={attachment.file.name}
                                                    width={320}
                                                    height={200}
                                                    className="h-32 w-full object-cover"
                                                />
                                                <p className="truncate px-2 py-1.5 text-xs text-slate-600">{attachment.file.name}</p>
                                                <button
                                                    type="button"
                                                    aria-label={`Remove ${attachment.file.name}`}
                                                    disabled={isSubmitting}
                                                    onClick={() => removeAttachment(index)}
                                                    className="absolute right-2 top-2 rounded-full bg-white/95 p-1 text-slate-700 shadow hover:text-rose-600 disabled:opacity-50"
                                                >
                                                    <X aria-hidden="true" className="h-4 w-4" />
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            {errorMessage && (
                                <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm text-rose-700">
                                    {errorMessage}
                                </p>
                            )}

                            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-xs text-slate-500"><span className="text-rose-600">*</span> Required fields</p>
                                <Button type="submit" disabled={isSubmitting} className="h-10 w-full rounded-lg bg-indigo-600 px-5 text-white hover:bg-indigo-700 sm:w-auto">
                                    {isSubmitting ? (
                                        <>
                                            <LoaderCircle aria-hidden="true" className="animate-spin" />
                                            Submitting...
                                        </>
                                    ) : "Submit request"}
                                </Button>
                            </div>
                        </form>
                    )}
                </div>
            </main>
            <SupportConfirmationDialog
                submissionId={submissionId}
                onClose={() => setSubmissionId(null)}
            />
        </div>
    );
}
