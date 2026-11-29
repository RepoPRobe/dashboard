"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle2 } from "lucide-react";

interface SupportConfirmationDialogProps {
    submissionId: string | null;
    onClose: () => void;
}

export default function SupportConfirmationDialog({
    submissionId,
    onClose,
}: SupportConfirmationDialogProps) {
    if (!submissionId) return null;

    return (
        <Dialog
            open={Boolean(submissionId)}
            onOpenChange={open => {
                if (!open) onClose();
            }}
        >
            <DialogContent className="gap-5 p-6 sm:max-w-md sm:p-8">
                <DialogHeader className="items-center text-center">
                    <CheckCircle2 aria-hidden="true" className="h-11 w-11 text-emerald-600" />
                    <DialogTitle className="text-xl font-semibold">Request received</DialogTitle>
                    <DialogDescription className="max-w-sm">
                        Thanks for reaching out. Your request has been submitted to the RepoPRobe support team.
                    </DialogDescription>
                </DialogHeader>

                <div className="rounded-lg bg-slate-50 p-4 text-center">
                    <p className="text-xs font-medium text-slate-500">Reference ID</p>
                    <p className="mt-1 break-all font-mono text-sm font-medium text-slate-900">
                        {submissionId}
                    </p>
                </div>

                <DialogFooter className="border-0 bg-transparent p-0 sm:justify-center">
                    <Button type="button" onClick={onClose} className="h-10 w-full rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 sm:w-auto sm:min-w-28">
                        Done
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
