import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Edit, Loader2, Lock, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { CarListing } from "../backend.d";
import { SAMPLE_CARS } from "../data/sampleCars";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAddListing,
  useAllListings,
  useDeleteListing,
  useIsAdmin,
  useUpdateListing,
} from "../hooks/useQueries";

const BRANDS = [
  "Maruti Suzuki",
  "Tata",
  "Mahindra",
  "Hyundai",
  "Honda",
  "Toyota",
];
const FUEL_TYPES = ["Petrol", "Diesel", "CNG", "Electric"];
const BODY_TYPES = ["Hatchback", "Sedan", "SUV", "MUV"];
const CITIES = [
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Chennai",
  "Hyderabad",
  "Pune",
  "Kolkata",
];
const SKELETON_KEYS = ["sk1", "sk2", "sk3", "sk4"];

const EMPTY_FORM = {
  title: "",
  brand: "",
  model: "",
  year: "",
  price: "",
  mileage: "",
  fuelType: "",
  bodyType: "",
  city: "",
  description: "",
  imageUrl: "",
};

export function AdminPanel() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: backendCars, isLoading: carsLoading } = useAllListings();
  const addListing = useAddListing();
  const deleteListing = useDeleteListing();
  const updateListing = useUpdateListing();

  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [showForm, setShowForm] = useState(false);

  const cars =
    backendCars && backendCars.length > 0 ? backendCars : SAMPLE_CARS;

  function handleField(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const listing: CarListing = {
      id: editingId ?? BigInt(0),
      title: form.title,
      brand: form.brand,
      model: form.model,
      year: BigInt(Number(form.year) || 2020),
      price: BigInt(Number(form.price) || 0),
      mileage: BigInt(Number(form.mileage) || 0),
      fuelType: form.fuelType,
      bodyType: form.bodyType,
      city: form.city,
      description: form.description,
      imageUrl: form.imageUrl,
      available: true,
    };

    try {
      if (editingId !== null) {
        await updateListing.mutateAsync({ id: editingId, listing });
        toast.success("Car listing updated!");
      } else {
        await addListing.mutateAsync(listing);
        toast.success("Car listing added!");
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      setShowForm(false);
    } catch {
      toast.error("Failed to save listing.");
    }
  }

  function startEdit(car: CarListing) {
    setForm({
      title: car.title,
      brand: car.brand,
      model: car.model,
      year: String(Number(car.year)),
      price: String(Number(car.price)),
      mileage: String(Number(car.mileage)),
      fuelType: car.fuelType,
      bodyType: car.bodyType,
      city: car.city,
      description: car.description,
      imageUrl: car.imageUrl,
    });
    setEditingId(car.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id: bigint) {
    try {
      await deleteListing.mutateAsync(id);
      toast.success("Listing deleted.");
    } catch {
      toast.error("Failed to delete listing.");
    }
  }

  if (!identity) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div
          data-ocid="admin.login.modal"
          className="text-center bg-card p-10 rounded-2xl shadow-card max-w-sm"
        >
          <Lock
            className="h-12 w-12 mx-auto mb-4"
            style={{ color: "oklch(0.72 0.17 60)" }}
          />
          <h2 className="text-xl font-bold text-foreground mb-2">
            Admin Access Required
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            Please login to access the admin panel.
          </p>
          <Button
            data-ocid="admin.login.button"
            onClick={login}
            disabled={isLoggingIn}
            className="w-full text-white"
            style={{ background: "oklch(0.72 0.17 60)" }}
          >
            {isLoggingIn ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : null}
            {isLoggingIn ? "Logging in..." : "Login"}
          </Button>
        </div>
      </main>
    );
  }

  if (adminLoading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <Loader2
          data-ocid="admin.loading_state"
          className="h-8 w-8 animate-spin"
          style={{ color: "oklch(0.72 0.17 60)" }}
        />
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div
          data-ocid="admin.error_state"
          className="text-center bg-card p-10 rounded-2xl shadow-card max-w-sm"
        >
          <Lock className="h-12 w-12 mx-auto mb-4 text-destructive" />
          <h2 className="text-xl font-bold text-foreground mb-2">
            Access Denied
          </h2>
          <p className="text-sm text-muted-foreground">
            You don't have admin privileges.
          </p>
        </div>
      </main>
    );
  }

  const isPending = addListing.isPending || updateListing.isPending;

  return (
    <main className="min-h-screen bg-background py-10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage car listings
            </p>
          </div>
          <Button
            data-ocid="admin.add.open_modal_button"
            onClick={() => {
              setForm(EMPTY_FORM);
              setEditingId(null);
              setShowForm((s) => !s);
            }}
            className="text-white gap-2"
            style={{ background: "oklch(0.72 0.17 60)" }}
          >
            <Plus className="h-4 w-4" />
            Add Listing
          </Button>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <div
            data-ocid="admin.form.modal"
            className="bg-card rounded-xl shadow-card p-6 mb-8"
          >
            <h2 className="text-lg font-bold text-foreground mb-6">
              {editingId !== null ? "Edit Listing" : "Add New Listing"}
            </h2>
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <div>
                <Label>Title *</Label>
                <Input
                  data-ocid="admin.title.input"
                  value={form.title}
                  onChange={(e) => handleField("title", e.target.value)}
                  placeholder="e.g. Maruti Suzuki Swift VXI 2020"
                  required
                />
              </div>
              <div>
                <Label>Brand *</Label>
                <Select
                  value={form.brand}
                  onValueChange={(v) => handleField("brand", v)}
                  required
                >
                  <SelectTrigger data-ocid="admin.brand.select">
                    <SelectValue placeholder="Select brand" />
                  </SelectTrigger>
                  <SelectContent>
                    {BRANDS.map((b) => (
                      <SelectItem key={b} value={b}>
                        {b}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Model *</Label>
                <Input
                  data-ocid="admin.model.input"
                  value={form.model}
                  onChange={(e) => handleField("model", e.target.value)}
                  placeholder="e.g. Swift VXI"
                  required
                />
              </div>
              <div>
                <Label>Year *</Label>
                <Input
                  data-ocid="admin.year.input"
                  type="number"
                  value={form.year}
                  onChange={(e) => handleField("year", e.target.value)}
                  placeholder="2020"
                  min={2000}
                  max={2025}
                  required
                />
              </div>
              <div>
                <Label>Price (\u20b9) *</Label>
                <Input
                  data-ocid="admin.price.input"
                  type="number"
                  value={form.price}
                  onChange={(e) => handleField("price", e.target.value)}
                  placeholder="650000"
                  required
                />
              </div>
              <div>
                <Label>Mileage (km) *</Label>
                <Input
                  data-ocid="admin.mileage.input"
                  type="number"
                  value={form.mileage}
                  onChange={(e) => handleField("mileage", e.target.value)}
                  placeholder="28000"
                  required
                />
              </div>
              <div>
                <Label>Fuel Type *</Label>
                <Select
                  value={form.fuelType}
                  onValueChange={(v) => handleField("fuelType", v)}
                  required
                >
                  <SelectTrigger data-ocid="admin.fuel.select">
                    <SelectValue placeholder="Select fuel" />
                  </SelectTrigger>
                  <SelectContent>
                    {FUEL_TYPES.map((f) => (
                      <SelectItem key={f} value={f}>
                        {f}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Body Type *</Label>
                <Select
                  value={form.bodyType}
                  onValueChange={(v) => handleField("bodyType", v)}
                  required
                >
                  <SelectTrigger data-ocid="admin.body.select">
                    <SelectValue placeholder="Select body" />
                  </SelectTrigger>
                  <SelectContent>
                    {BODY_TYPES.map((b) => (
                      <SelectItem key={b} value={b}>
                        {b}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>City *</Label>
                <Select
                  value={form.city}
                  onValueChange={(v) => handleField("city", v)}
                  required
                >
                  <SelectTrigger data-ocid="admin.city.select">
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    {CITIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <Label>Image URL</Label>
                <Input
                  data-ocid="admin.imageurl.input"
                  value={form.imageUrl}
                  onChange={(e) => handleField("imageUrl", e.target.value)}
                  placeholder="https://..."
                />
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <Label>Description *</Label>
                <Textarea
                  data-ocid="admin.description.textarea"
                  value={form.description}
                  onChange={(e) => handleField("description", e.target.value)}
                  rows={3}
                  placeholder="Car description..."
                  required
                />
              </div>
              <div className="sm:col-span-2 lg:col-span-3 flex gap-3 justify-end">
                <Button
                  type="button"
                  variant="outline"
                  data-ocid="admin.form.cancel_button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setForm(EMPTY_FORM);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  data-ocid="admin.form.submit_button"
                  disabled={isPending}
                  className="text-white"
                  style={{ background: "oklch(0.72 0.17 60)" }}
                >
                  {isPending ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : null}
                  {isPending
                    ? "Saving..."
                    : editingId !== null
                      ? "Update"
                      : "Add Listing"}
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Listings table */}
        <div className="bg-card rounded-xl shadow-card overflow-hidden">
          <div className="p-5 border-b border-border">
            <h2 className="font-bold text-foreground">
              All Listings ({cars.length})
            </h2>
          </div>
          {carsLoading ? (
            <div
              className="p-6 space-y-3"
              data-ocid="admin.table.loading_state"
            >
              {SKELETON_KEYS.map((k) => (
                <Skeleton key={k} className="h-12" />
              ))}
            </div>
          ) : (
            <Table data-ocid="admin.listings.table">
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Brand</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>City</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cars.map((car, i) => (
                  <TableRow
                    key={String(car.id)}
                    data-ocid={`admin.listings.item.${i + 1}`}
                  >
                    <TableCell className="font-medium text-sm">
                      {car.title}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {car.brand}
                    </TableCell>
                    <TableCell
                      className="text-sm font-semibold"
                      style={{ color: "oklch(0.72 0.17 60)" }}
                    >
                      \u20b9{(Number(car.price) / 100000).toFixed(2)}L
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {car.city}
                    </TableCell>
                    <TableCell>
                      <Badge variant={car.available ? "default" : "secondary"}>
                        {car.available ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          data-ocid={`admin.edit.${i + 1}.button`}
                          size="sm"
                          variant="outline"
                          onClick={() => startEdit(car)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              data-ocid={`admin.delete.${i + 1}.button`}
                              size="sm"
                              variant="outline"
                              className="text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent data-ocid="admin.delete.dialog">
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                Delete Listing?
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                This will permanently remove "{car.title}" from
                                the listings.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel data-ocid="admin.delete.cancel_button">
                                Cancel
                              </AlertDialogCancel>
                              <AlertDialogAction
                                data-ocid="admin.delete.confirm_button"
                                onClick={() => handleDelete(car.id)}
                                className="bg-destructive text-white hover:bg-destructive/90"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </div>
    </main>
  );
}
