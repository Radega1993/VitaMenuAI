import { prisma } from './prisma'

// MVP: Using basic types for now
type ProfileData = any
type WeeklyPlanData = any
// type RecipeData = any
type ShoppingListData = any

// User and Profile operations
export async function getUserById(id: string) {
    return prisma.user.findUnique({
        where: { id },
        include: { profile: true }
    })
}

export async function getUserByEmail(email: string) {
    return prisma.user.findUnique({
        where: { email },
        include: { profile: true }
    })
}

export async function createProfile(userId: string, data: ProfileData) {
    return prisma.profile.upsert({
        where: { userId },
        update: data,
        create: {
            userId,
            ...data
        }
    })
}

export async function updateProfile(userId: string, data: ProfileData) {
    return prisma.profile.update({
        where: { userId },
        data
    })
}

export async function getProfile(userId: string) {
    return prisma.profile.findUnique({
        where: { userId }
    })
}

// Weekly Plan operations
export async function createWeeklyPlan(userId: string, weekStartDate: Date, data: WeeklyPlanData) {
    return prisma.weeklyPlan.create({
        data: {
            userId,
            weekStartDate,
            ...data
        },
        include: {
            meals: true,
            shoppingList: true
        }
    })
}

export async function getWeeklyPlan(id: string) {
    return prisma.weeklyPlan.findUnique({
        where: { id },
        include: {
            meals: {
                orderBy: [
                    { dayIndex: 'asc' },
                    { mealType: 'asc' }
                ]
            },
            shoppingList: true
        }
    })
}

export async function getWeeklyPlanByDate(userId: string, weekStartDate: Date) {
    return prisma.weeklyPlan.findUnique({
        where: {
            userId_weekStartDate: {
                userId,
                weekStartDate
            }
        },
        include: {
            meals: {
                orderBy: [
                    { dayIndex: 'asc' },
                    { mealType: 'asc' }
                ]
            },
            shoppingList: true
        }
    })
}

export async function getUserWeeklyPlans(userId: string, limit = 10) {
    return prisma.weeklyPlan.findMany({
        where: { userId },
        orderBy: { weekStartDate: 'desc' },
        take: limit,
        include: {
            meals: true,
            shoppingList: true
        }
    })
}

export async function updateWeeklyPlan(id: string, data: WeeklyPlanData) {
    return prisma.weeklyPlan.update({
        where: { id },
        data
    })
}

// Meal operations
export async function createMeal(planId: string, data: any) {
    return prisma.meal.create({
        data: {
            planId,
            ...data
        }
    })
}

export async function updateMeal(id: string, data: any) {
    return prisma.meal.update({
        where: { id },
        data
    })
}

export async function deleteMeal(id: string) {
    return prisma.meal.delete({
        where: { id }
    })
}

// Recipe operations
export async function createRecipe(data: any) {
    return prisma.recipe.create({
        data
    })
}

export async function getRecipe(id: string) {
    return prisma.recipe.findUnique({
        where: { id }
    })
}

export async function updateRecipe(id: string, data: any) {
    return prisma.recipe.update({
        where: { id },
        data
    })
}

export async function searchRecipes(query: string, limit = 10) {
    return prisma.recipe.findMany({
        where: {
            OR: [
                { name: { contains: query, mode: 'insensitive' } },
                { description: { contains: query, mode: 'insensitive' } },
                { tags: { hasSome: [query] } }
            ]
        },
        take: limit,
        orderBy: { timesUsed: 'desc' }
    })
}

// Shopping List operations
export async function createShoppingList(planId: string, data: ShoppingListData) {
    return prisma.shoppingList.create({
        data: {
            planId,
            ...data
        }
    })
}

export async function updateShoppingList(id: string, data: ShoppingListData) {
    return prisma.shoppingList.update({
        where: { id },
        data
    })
}

export async function getShoppingList(planId: string) {
    return prisma.shoppingList.findUnique({
        where: { planId }
    })
}

// Favorite operations
export async function addFavorite(userId: string, recipeId: string) {
    return prisma.favorite.create({
        data: { userId, recipeId }
    })
}

export async function removeFavorite(userId: string, recipeId: string) {
    return prisma.favorite.delete({
        where: {
            userId_recipeId: { userId, recipeId }
        }
    })
}

export async function getUserFavorites(userId: string) {
    return prisma.favorite.findMany({
        where: { userId },
        include: { recipe: true }
    })
}

export async function isFavorite(userId: string, recipeId: string) {
    const favorite = await prisma.favorite.findUnique({
        where: {
            userId_recipeId: { userId, recipeId }
        }
    })
    return !!favorite
}

// Feedback operations
export async function createFeedback(userId: string, type: string, data: any) {
    return prisma.feedback.create({
        data: {
            userId,
            type,
            data
        }
    })
}

export async function getUserFeedback(userId: string, type?: string) {
    return prisma.feedback.findMany({
        where: {
            userId,
            ...(type && { type })
        },
        orderBy: { createdAt: 'desc' }
    })
}

// Email Schedule operations
export async function createEmailSchedule(userId: string, data: any) {
    return prisma.emailSchedule.upsert({
        where: { userId },
        update: data,
        create: {
            userId,
            ...data
        }
    })
}

export async function getEmailSchedule(userId: string) {
    return prisma.emailSchedule.findUnique({
        where: { userId }
    })
}

export async function getPendingEmailSchedules() {
    const now = new Date()
    return prisma.emailSchedule.findMany({
        where: {
            isActive: true,
            nextRunAt: {
                lte: now
            }
        },
        include: {
            user: {
                include: {
                    profile: true
                }
            }
        }
    })
}

// Email Log operations
export async function createEmailLog(userId: string, type: string, status: string, planId?: string, errorMessage?: string) {
    return prisma.emailLog.create({
        data: {
            userId,
            type,
            status,
            planId,
            errorMessage,
            sentAt: status === 'sent' ? new Date() : null
        }
    })
}

export async function updateEmailLog(id: string, data: any) {
    return prisma.emailLog.update({
        where: { id },
        data
    })
}

// Subscription operations
export async function createSubscription(userId: string, data: any) {
    return prisma.subscription.upsert({
        where: { userId },
        update: data,
        create: {
            userId,
            ...data
        }
    })
}

export async function getSubscription(userId: string) {
    return prisma.subscription.findUnique({
        where: { userId }
    })
}

// Utility functions
export async function getUserStats(userId: string) {
    const [plansCount, favoritesCount, feedbackCount] = await Promise.all([
        prisma.weeklyPlan.count({ where: { userId } }),
        prisma.favorite.count({ where: { userId } }),
        prisma.feedback.count({ where: { userId } })
    ])

    return {
        plansCount,
        favoritesCount,
        feedbackCount
    }
} 