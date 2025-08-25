import { useState, useEffect } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Plus, Search, Edit, Eye, Heart, LogOut, FileText } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";

interface MedicalRecord {
  id: string;
  patient_id: string;
  doctor_id: string;
  appointment_id?: string;
  visit_date: string;
  symptoms?: string;
  diagnosis?: string;
  prescription?: string;
  lab_reports?: string;
  notes?: string;
  created_at: string;
}

const MedicalRecords = () => {
  const { signOut } = useAuth();
  const { toast } = useToast();
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [patients, setPatients] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    patient_id: "",
    doctor_id: "",
    visit_date: "",
    symptoms: "",
    diagnosis: "",
    prescription: "",
    lab_reports: "",
    notes: "",
  });

  useEffect(() => {
    fetchRecords();
    fetchPatients();
    fetchDoctors();
  }, []);

  const fetchRecords = async () => {
    try {
      const { data, error } = await supabase
        .from("medical_records")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setRecords(data || []);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch medical records",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchPatients = async () => {
    try {
      const { data, error } = await supabase
        .from("patients")
        .select("id, full_name, patient_id");
      if (error) throw error;
      setPatients(data || []);
    } catch (error) {
      console.error("Failed to fetch patients:", error);
    }
  };

  const fetchDoctors = async () => {
    try {
      const { data, error } = await supabase
        .from("doctors")
        .select("id, full_name, doctor_id");
      if (error) throw error;
      setDoctors(data || []);
    } catch (error) {
      console.error("Failed to fetch doctors:", error);
    }
  };

  const handleAddRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const { error } = await supabase
        .from("medical_records")
        .insert([formData]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Medical record added successfully",
      });

      setIsAddDialogOpen(false);
      setFormData({
        patient_id: "",
        doctor_id: "",
        visit_date: "",
        symptoms: "",
        diagnosis: "",
        prescription: "",
        lab_reports: "",
        notes: "",
      });
      fetchRecords();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add medical record",
        variant: "destructive",
      });
    }
  };

  const filteredRecords = records.filter(record =>
    record.diagnosis?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.symptoms?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="border-b bg-card px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <div className="flex items-center gap-2">
                  <Heart className="h-6 w-6 text-primary" />
                  <h1 className="text-2xl font-bold text-primary">CareFlow</h1>
                </div>
              </div>
              <Button variant="outline" onClick={signOut} className="flex items-center gap-2">
                <LogOut className="h-4 w-4" />
                Sign Out
              </Button>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight">Medical Records</h2>
                  <p className="text-muted-foreground">Patient medical history and records</p>
                </div>
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Add Record
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Add Medical Record</DialogTitle>
                      <DialogDescription>Enter patient medical record</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleAddRecord} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="patient_id">Patient *</Label>
                          <select
                            id="patient_id"
                            value={formData.patient_id}
                            onChange={(e) => setFormData({...formData, patient_id: e.target.value})}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                            required
                          >
                            <option value="">Select Patient</option>
                            {patients.map((patient) => (
                              <option key={patient.id} value={patient.id}>
                                {patient.full_name} ({patient.patient_id})
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <Label htmlFor="doctor_id">Doctor *</Label>
                          <select
                            id="doctor_id"
                            value={formData.doctor_id}
                            onChange={(e) => setFormData({...formData, doctor_id: e.target.value})}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                            required
                          >
                            <option value="">Select Doctor</option>
                            {doctors.map((doctor) => (
                              <option key={doctor.id} value={doctor.id}>
                                {doctor.full_name} ({doctor.doctor_id})
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <Label htmlFor="visit_date">Visit Date *</Label>
                          <Input
                            id="visit_date"
                            type="date"
                            value={formData.visit_date}
                            onChange={(e) => setFormData({...formData, visit_date: e.target.value})}
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="symptoms">Symptoms</Label>
                        <textarea
                          id="symptoms"
                          value={formData.symptoms}
                          onChange={(e) => setFormData({...formData, symptoms: e.target.value})}
                          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                          placeholder="Patient symptoms"
                        />
                      </div>
                      <div>
                        <Label htmlFor="diagnosis">Diagnosis</Label>
                        <textarea
                          id="diagnosis"
                          value={formData.diagnosis}
                          onChange={(e) => setFormData({...formData, diagnosis: e.target.value})}
                          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                          placeholder="Medical diagnosis"
                        />
                      </div>
                      <div>
                        <Label htmlFor="prescription">Prescription</Label>
                        <textarea
                          id="prescription"
                          value={formData.prescription}
                          onChange={(e) => setFormData({...formData, prescription: e.target.value})}
                          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                          placeholder="Prescribed medications"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lab_reports">Lab Reports</Label>
                        <textarea
                          id="lab_reports"
                          value={formData.lab_reports}
                          onChange={(e) => setFormData({...formData, lab_reports: e.target.value})}
                          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                          placeholder="Lab test results"
                        />
                      </div>
                      <div>
                        <Label htmlFor="notes">Notes</Label>
                        <textarea
                          id="notes"
                          value={formData.notes}
                          onChange={(e) => setFormData({...formData, notes: e.target.value})}
                          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                          placeholder="Additional notes"
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button type="submit">Add Record</Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>

              {/* Search */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="Search records by diagnosis or symptoms..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Records Table */}
              <Card>
                <CardHeader>
                  <CardTitle>Medical Records</CardTitle>
                  <CardDescription>
                    Total {filteredRecords.length} records
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="text-center py-8">Loading...</div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Visit Date</TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead>Doctor</TableHead>
                          <TableHead>Diagnosis</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredRecords.map((record) => (
                          <TableRow key={record.id}>
                            <TableCell>{new Date(record.visit_date).toLocaleDateString()}</TableCell>
                            <TableCell className="font-medium">{record.patient_id}</TableCell>
                            <TableCell>{record.doctor_id}</TableCell>
                            <TableCell>{record.diagnosis || "-"}</TableCell>
                            <TableCell>
                              <Badge variant="secondary">Complete</Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-2">
                                <Button size="sm" variant="outline">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button size="sm" variant="outline">
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default MedicalRecords;