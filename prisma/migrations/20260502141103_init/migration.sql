-- CreateEnum
CREATE TYPE "UserType" AS ENUM ('USER', 'ADMIN', 'SUPERADMIN');

-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE');

-- CreateEnum
CREATE TYPE "AdsStatus" AS ENUM ('PENDING', 'ACTIVE', 'REJECTED');

-- CreateEnum
CREATE TYPE "RentFrequency" AS ENUM ('MINUTLY', 'HOURLY', 'DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY');

-- CreateEnum
CREATE TYPE "PeriodUnit" AS ENUM ('MINUTE', 'HOUR', 'DAY', 'WEEK', 'MONTH', 'YEAR');

-- CreateEnum
CREATE TYPE "AttributeType" AS ENUM ('TEXT', 'NUMBER', 'SELECT', 'BOOLEAN');

-- CreateEnum
CREATE TYPE "BookStatus" AS ENUM ('PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED');

-- CreateTable
CREATE TABLE "Users" (
    "id" SERIAL NOT NULL,
    "full_name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "birth_date" TIMESTAMP(3),
    "gender" "Gender",
    "subscription_ads_limit" INTEGER NOT NULL DEFAULT 3,
    "active_ads_count" INTEGER NOT NULL DEFAULT 0,
    "last_otp_sent_at" TIMESTAMP(3),
    "verification_code" TEXT,
    "verification_expiry" TIMESTAMP(3),
    "reset_password_code" TEXT,
    "reset_password_expiry" TIMESTAMP(3),
    "language" TEXT NOT NULL DEFAULT 'en',
    "theme" TEXT NOT NULL DEFAULT 'light',
    "permissions" JSONB,
    "user_type" "UserType" NOT NULL DEFAULT 'USER',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "country_id" INTEGER,
    "governorate_id" INTEGER,
    "city_id" INTEGER,

    CONSTRAINT "Users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RefreshToken" (
    "id" SERIAL NOT NULL,
    "token" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RefreshToken_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Countries" (
    "id" SERIAL NOT NULL,
    "name" JSONB NOT NULL,

    CONSTRAINT "Countries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Governorates" (
    "id" SERIAL NOT NULL,
    "name" JSONB NOT NULL,
    "country_id" INTEGER NOT NULL,

    CONSTRAINT "Governorates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Cities" (
    "id" SERIAL NOT NULL,
    "name" JSONB NOT NULL,
    "governorate_id" INTEGER NOT NULL,

    CONSTRAINT "Cities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Categories" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" JSONB NOT NULL,
    "parent_id" TEXT,

    CONSTRAINT "Categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ads" (
    "id" TEXT NOT NULL,
    "title" JSONB NOT NULL,
    "description" TEXT NOT NULL,
    "status" "AdsStatus" NOT NULL DEFAULT 'PENDING',
    "reject_reason" TEXT,
    "featured_priority" INTEGER NOT NULL DEFAULT 0,
    "rent_amount" DECIMAL(65,30),
    "rent_currency" TEXT,
    "rent_frequency" "RentFrequency",
    "deposit_amount" DECIMAL(65,30),
    "min_rent_period" INTEGER,
    "min_rent_period_unit" "PeriodUnit",
    "available_from" TIMESTAMP(3),
    "available_to" TIMESTAMP(3),
    "country_id" INTEGER,
    "governorate_id" INTEGER,
    "city_id" INTEGER,
    "tags" TEXT[],
    "views_count" INTEGER NOT NULL DEFAULT 0,
    "reach_count" INTEGER NOT NULL DEFAULT 0,
    "favorites_count" INTEGER NOT NULL DEFAULT 0,
    "user_id" INTEGER NOT NULL,
    "category_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Ads_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Attributes" (
    "id" TEXT NOT NULL,
    "name" JSONB NOT NULL,
    "type" "AttributeType" NOT NULL,
    "category_id" TEXT NOT NULL,

    CONSTRAINT "Attributes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AttributeOptions" (
    "id" TEXT NOT NULL,
    "attribute_id" TEXT NOT NULL,
    "value" JSONB NOT NULL,

    CONSTRAINT "AttributeOptions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AdAttributeValues" (
    "id" TEXT NOT NULL,
    "ad_id" TEXT NOT NULL,
    "attribute_id" TEXT NOT NULL,
    "text_value" TEXT,
    "number_value" DOUBLE PRECISION,
    "boolean_value" BOOLEAN,
    "option_id" TEXT,

    CONSTRAINT "AdAttributeValues_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Booking" (
    "id" TEXT NOT NULL,
    "ad_id" TEXT NOT NULL,
    "owner_id" INTEGER NOT NULL,
    "user_id" INTEGER NOT NULL,
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3) NOT NULL,
    "total_price" DECIMAL(65,30) NOT NULL,
    "status" "BookStatus" NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Booking_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AdFavorite" (
    "id" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,
    "ad_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AdFavorite_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Users_email_key" ON "Users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Users_phone_key" ON "Users"("phone");

-- CreateIndex
CREATE INDEX "Users_country_id_idx" ON "Users"("country_id");

-- CreateIndex
CREATE INDEX "Users_governorate_id_idx" ON "Users"("governorate_id");

-- CreateIndex
CREATE INDEX "Users_city_id_idx" ON "Users"("city_id");

-- CreateIndex
CREATE UNIQUE INDEX "RefreshToken_token_key" ON "RefreshToken"("token");

-- CreateIndex
CREATE INDEX "RefreshToken_userId_idx" ON "RefreshToken"("userId");

-- CreateIndex
CREATE INDEX "Governorates_country_id_idx" ON "Governorates"("country_id");

-- CreateIndex
CREATE INDEX "Cities_governorate_id_idx" ON "Cities"("governorate_id");

-- CreateIndex
CREATE UNIQUE INDEX "Categories_slug_key" ON "Categories"("slug");

-- CreateIndex
CREATE INDEX "Categories_parent_id_idx" ON "Categories"("parent_id");

-- CreateIndex
CREATE INDEX "Ads_status_idx" ON "Ads"("status");

-- CreateIndex
CREATE INDEX "Ads_category_id_idx" ON "Ads"("category_id");

-- CreateIndex
CREATE INDEX "Ads_user_id_idx" ON "Ads"("user_id");

-- CreateIndex
CREATE INDEX "Ads_city_id_idx" ON "Ads"("city_id");

-- CreateIndex
CREATE INDEX "Ads_governorate_id_idx" ON "Ads"("governorate_id");

-- CreateIndex
CREATE INDEX "Ads_country_id_idx" ON "Ads"("country_id");

-- CreateIndex
CREATE INDEX "Ads_featured_priority_idx" ON "Ads"("featured_priority");

-- CreateIndex
CREATE INDEX "Ads_created_at_idx" ON "Ads"("created_at");

-- CreateIndex
CREATE INDEX "Ads_rent_amount_idx" ON "Ads"("rent_amount");

-- CreateIndex
CREATE INDEX "Attributes_category_id_idx" ON "Attributes"("category_id");

-- CreateIndex
CREATE INDEX "AttributeOptions_attribute_id_idx" ON "AttributeOptions"("attribute_id");

-- CreateIndex
CREATE INDEX "AdAttributeValues_ad_id_idx" ON "AdAttributeValues"("ad_id");

-- CreateIndex
CREATE INDEX "AdAttributeValues_attribute_id_idx" ON "AdAttributeValues"("attribute_id");

-- CreateIndex
CREATE INDEX "AdAttributeValues_option_id_idx" ON "AdAttributeValues"("option_id");

-- CreateIndex
CREATE INDEX "Booking_ad_id_idx" ON "Booking"("ad_id");

-- CreateIndex
CREATE INDEX "Booking_user_id_idx" ON "Booking"("user_id");

-- CreateIndex
CREATE INDEX "AdFavorite_user_id_idx" ON "AdFavorite"("user_id");

-- CreateIndex
CREATE INDEX "AdFavorite_ad_id_idx" ON "AdFavorite"("ad_id");

-- CreateIndex
CREATE UNIQUE INDEX "AdFavorite_user_id_ad_id_key" ON "AdFavorite"("user_id", "ad_id");

-- AddForeignKey
ALTER TABLE "Users" ADD CONSTRAINT "Users_country_id_fkey" FOREIGN KEY ("country_id") REFERENCES "Countries"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Users" ADD CONSTRAINT "Users_governorate_id_fkey" FOREIGN KEY ("governorate_id") REFERENCES "Governorates"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Users" ADD CONSTRAINT "Users_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "Cities"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RefreshToken" ADD CONSTRAINT "RefreshToken_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Governorates" ADD CONSTRAINT "Governorates_country_id_fkey" FOREIGN KEY ("country_id") REFERENCES "Countries"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Cities" ADD CONSTRAINT "Cities_governorate_id_fkey" FOREIGN KEY ("governorate_id") REFERENCES "Governorates"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Categories" ADD CONSTRAINT "Categories_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "Categories"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ads" ADD CONSTRAINT "Ads_country_id_fkey" FOREIGN KEY ("country_id") REFERENCES "Countries"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ads" ADD CONSTRAINT "Ads_governorate_id_fkey" FOREIGN KEY ("governorate_id") REFERENCES "Governorates"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ads" ADD CONSTRAINT "Ads_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "Cities"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ads" ADD CONSTRAINT "Ads_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ads" ADD CONSTRAINT "Ads_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "Categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Attributes" ADD CONSTRAINT "Attributes_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "Categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AttributeOptions" ADD CONSTRAINT "AttributeOptions_attribute_id_fkey" FOREIGN KEY ("attribute_id") REFERENCES "Attributes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AdAttributeValues" ADD CONSTRAINT "AdAttributeValues_ad_id_fkey" FOREIGN KEY ("ad_id") REFERENCES "Ads"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AdAttributeValues" ADD CONSTRAINT "AdAttributeValues_attribute_id_fkey" FOREIGN KEY ("attribute_id") REFERENCES "Attributes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AdAttributeValues" ADD CONSTRAINT "AdAttributeValues_option_id_fkey" FOREIGN KEY ("option_id") REFERENCES "AttributeOptions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_ad_id_fkey" FOREIGN KEY ("ad_id") REFERENCES "Ads"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AdFavorite" ADD CONSTRAINT "AdFavorite_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AdFavorite" ADD CONSTRAINT "AdFavorite_ad_id_fkey" FOREIGN KEY ("ad_id") REFERENCES "Ads"("id") ON DELETE CASCADE ON UPDATE CASCADE;
