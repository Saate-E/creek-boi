export type LocalTimestamp = { toDate: () => Date };
export type Member = { id: string; fullName: string; email: string; phone: string; gender: string; location: string; passportUrl: string; status: "pending" | "approved"; isApproved: boolean; registrationDate: LocalTimestamp | null; memberNumber?: string };
export type GalleryItem = { id: string; imageUrl: string; caption: string; createdAt: LocalTimestamp | null };
