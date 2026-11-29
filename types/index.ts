export interface UserType {
    id: string;
    login: string; // username
    avatarUrl: string;
    githubUrl: string;
    userType: string;
}

export type GithubInstallationType = {
    _id: string;
    installationId: string;
    ownedBy?: UserType | null;
    githubRedirect: string;
    target: {
        id: string;
        accountType: string;
    };
    installedBy?: UserType | null;
    suspendedAt?: Date | null;
    installedOn?: Date | null;
    lastUpdatedAt?: Date | null;
    repositorySelection: "all" | "selected";
    createdAt: Date;
    updatedAt: Date;
}

export type SupportType = "bug" | "feature" | "feedback";
export type SupportStatus = "open" | "in_progress" | "resolved" | "closed";

export interface SupportAttachment {
    url: string;
    filename: string;
    contentType: string;
}

export interface SupportUserReference {
    _id: string;
    githubLogin: string;
    name: string | null;
    avatarUrl: string | null;
}

export interface SupportSubmission {
    _id: string;
    referenceId: string | SupportUserReference;
    email: string;
    type: SupportType;
    title: string;
    description: string;
    attachments: SupportAttachment[];
    isViewed: boolean;
    status: SupportStatus;
    createdAt: string;
    updatedAt: string;
}