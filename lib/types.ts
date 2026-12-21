import type { PaymentStatus, RequestStatus, Role } from "@/lib/constants"

export type Meta = { page: number; limit: number; total: number; totalPages: number; unread?: number }

export type Paginated<T> = { items: T[]; meta: Meta }

export type Category = {
  _id: string
  name: string
  slug: string
  description: string
  image: string
  pricePerKg: number
  examples: string[]
  isActive: boolean
  usageCount?: number
  createdAt: string
}

export type Area = {
  _id: string
  name: string
  city: string
  description: string
  isActive: boolean
  createdAt: string
}

export type RecyclingCenter = {
  _id: string
  name: string
  address: string
  city: string
  phone: string
  acceptedCategories: { _id: string; name: string }[]
  isActive: boolean
  createdAt: string
}

export type Person = { id: string; name: string; email: string; phone: string }

export type RequestItem = {
  _id: string
  category: string
  categoryName: string
  categoryImage: string
  unitPrice: number
  estimatedWeight: number
  description: string
  wasteImage: string
  actualWeight: number | null
  lineTotal: number | null
  recyclableWeight: number | null
  nonRecyclableWeight: number | null
  recyclingCenter: string | null
  recyclingCenterName: string
  processingNotes: string
  processingStatus: "PENDING" | "PROCESSED"
  processedAt: string | null
}

export type TimelineEntry = { status: RequestStatus; note: string; by: string; at: string }

export type CollectionRequest = {
  _id: string
  requestNumber: string
  customer: Person
  operator: Person | null
  items: RequestItem[]
  pickup: {
    address: string
    area: string
    areaName: string
    city: string
    preferredDate: string
    preferredTimeSlot: string
    instructions: string
  }
  schedule: { date: string | null; timeSlot: string }
  collectionInfo: { collectedAt: string | null; notes: string; proofImage: string }
  estimatedFee: number
  finalFee: number | null
  status: RequestStatus
  paymentStatus: PaymentStatus
  paidAt: string | null
  transactionId: string
  rejectionReason: string
  cancellationReason: string
  completedAt: string | null
  timeline?: TimelineEntry[]
  createdAt: string
  updatedAt: string
}

export type Payment = {
  _id: string
  request: string
  requestNumber: string
  customer: string
  customerName: string
  customerEmail: string
  amount: number
  currency: string
  provider: string
  method: string
  sessionId: string
  transactionId: string | null
  status: "PENDING" | "PAID" | "FAILED" | "CANCELLED"
  paidAt: string | null
  failureReason: string
  createdAt: string
}

export type Notification = {
  _id: string
  type: string
  title: string
  message: string
  link: string
  isRead: boolean
  createdAt: string
}

export type Profile = {
  _id: string
  name: string
  email: string
  image: string
  role: Role
  phone: string
  status: "ACTIVE" | "INACTIVE"
  address: string
  city: string
  createdAt: string
}

export type Operator = {
  _id: string
  name: string
  email: string
  phone: string
  image: string
  status: "ACTIVE" | "INACTIVE"
  createdAt: string
  totalAssigned: number
  activeRequests: number
  completedRequests: number
  totalCollectedKg?: number
  recentRequests?: {
    _id: string
    requestNumber: string
    status: RequestStatus
    paymentStatus: PaymentStatus
    finalFee: number | null
    estimatedFee: number
    createdAt: string
    customer: { name: string }
    pickup: { areaName: string }
  }[]
}

export type StatusCount = { status: RequestStatus; count: number }
export type CategoryStat = {
  categoryId: string
  name: string
  weight: number
  recyclable: number
  nonRecyclable: number
  requests: number
}

export type CustomerStats = {
  summary: {
    totalRequests: number
    pendingRequests: number
    scheduledPickups: number
    completedCollections: number
    awaitingPayment: number
    totalWasteCollected: number
    totalRecycled: number
    totalAmountPaid: number
  }
  statusDistribution: StatusCount[]
  recentRequests: (Pick<
    CollectionRequest,
    "_id" | "requestNumber" | "status" | "paymentStatus" | "estimatedFee" | "finalFee" | "createdAt"
  > & { pickup: { preferredDate: string; areaName: string }; categories: string[] })[]
}

export type OperatorStats = {
  summary: {
    totalAssigned: number
    newAssigned: number
    scheduledPickups: number
    collectedRequests: number
    completedRequests: number
    totalCollectedWeight: number
    totalRecycledWeight: number
  }
  monthlyCollections: { month: string; collections: number; weight: number }[]
  categoryDistribution: CategoryStat[]
  statusDistribution: StatusCount[]
  upcomingPickups: (Pick<CollectionRequest, "_id" | "requestNumber" | "status" | "schedule"> & {
    customer: { name: string }
    pickup: { areaName: string; address: string; preferredDate: string }
  })[]
}

export type AdminStats = {
  summary: {
    totalCustomers: number
    totalOperators: number
    totalRequests: number
    pendingRequests: number
    scheduledPickups: number
    completedRequests: number
    totalWasteCollected: number
    totalRecycledWaste: number
    totalNonRecycledWaste: number
    totalRevenue: number
    paidTransactions: number
  }
  monthlyRequests: { month: string; requests: number; completed: number }[]
  monthlyRevenue: { month: string; revenue: number; payments: number }[]
  monthlyWaste: { month: string; collected: number; recycled: number }[]
  categoryDistribution: CategoryStat[]
  recycledVsNonRecycled: { name: string; value: number }[]
  statusDistribution: StatusCount[]
  areaStats: { areaId: string; name: string; city: string; requests: number; completed: number; weight: number; revenue: number }[]
  recyclingCenterStats: {
    centerId: string
    name: string
    city: string
    batches: number
    recycled: number
    nonRecycled: number
    recyclingRate: number
  }[]
}

export type PublicStats = {
  wasteCollected: number
  wasteRecycled: number
  customers: number
  serviceAreas: number
  categories: number
  completedPickups: number
}
