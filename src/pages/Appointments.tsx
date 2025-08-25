import { useState, useEffect } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Plus, Calendar as CalendarIcon, Clock, Heart, LogOut } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";

interface Appointment {
  id: string;
  appointment_id: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
  reason?: string;
  consultation_fee: string; // Supabase returns DECIMAL as string
  created_at: string;
  patients: {
    full_name: string;
    patient_id: string;
  };
  doctors: {
    full_name: string;
    doctor_id: string;
    specialization: string;
  };
}

interface Patient {
  id: string;
  patient_id: string;
  full_name: string;
}

interface Doctor {
  id: string;
  doctor_id: string;
  full_name: string;
  specialization: string;
  consultation_fee: string; // DECIMAL as string
}

const Appointments = () => {
  const { signOut, user } = useAuth();
  const { toast } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    patient_id: "",
    doctor_id: "",
    appointment_date: "",
    appointment_time: "",
    reason: "",
    consultation_fee: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [appointmentsRes, patientsRes, doctorsRes] = await Promise.all([
        supabase
          .from("appointments")
          .select(`
            *,
            patients(full_name, patient_id),
            doctors(full_name, doctor_id, specialization)
          `)
          .order("appointment_date", { ascending: false }),
        supabase.from("patients").select("id, patient_id, full_name"),
        supabase.from("doctors").select("id, doctor_id, full_name, specialization, consultation_fee")
      ]);

      if (appointmentsRes.error) throw appointmentsRes.error;
      if (patientsRes.error) throw patientsRes.error;
      if (doctorsRes.error) throw doctorsRes.error;

      setAppointments((appointmentsRes.data as unknown as Appointment[]) || []);
      setPatients(patientsRes.data || []);
      setDoctors((doctorsRes.data as unknown as Doctor[]) || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Failed to fetch data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddAppointment = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic client-side validation
    if (!formData.patient_id || !formData.doctor_id || !formData.appointment_date || !formData.appointment_time) {
      toast({
        title: "Missing required fields",
        description: "Please select patient, doctor, date and time.",
        variant: "destructive",
      });
      return;
    }

    try {
      const { error } = await supabase
        .from("appointments")
        .insert([
          {
            patient_id: formData.patient_id,
            doctor_id: formData.doctor_id,
            appointment_date: formData.appointment_date,
            appointment_time: formData.appointment_time,
            reason: formData.reason || null,
            consultation_fee: formData.consultation_fee ? Number(formData.consultation_fee) : 0,
            created_by: user?.id ?? null,
          },
        ]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Appointment booked successfully",
      });

      setIsAddDialogOpen(false);
      setFormData({
        patient_id: "",
        doctor_id: "",
        appointment_date: "",
        appointment_time: "",
        reason: "",
        consultation_fee: "",
      });
      fetchData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Failed to book appointment",
        variant: "destructive",
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled": return "bg-blue-100 text-blue-800";
      case "completed": return "bg-green-100 text-green-800";
      case "cancelled": return "bg-red-100 text-red-800";
      case "no_show": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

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
                  <h2 className="text-3xl font-bold tracking-tight">Appointments</h2>
                  <p className="text-muted-foreground">Manage patient appointments</p>
                </div>
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Book Appointment
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Book New Appointment</DialogTitle>
                      <DialogDescription>Schedule a patient appointment</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleAddAppointment} className="space-y-4">
                      <div>
                        <Label htmlFor="patient">Patient *</Label>
                        <Select value={formData.patient_id} onValueChange={(value) => setFormData({...formData, patient_id: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select patient" />
                          </SelectTrigger>
                          <SelectContent>
                            {patients.map((patient) => (
                              <SelectItem key={patient.id} value={patient.id}>
                                {patient.full_name} ({patient.patient_id})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="doctor">Doctor *</Label>
                        <Select 
                          value={formData.doctor_id} 
                          onValueChange={(value) => {
                            const selectedDoctor = doctors.find(d => d.id === value);
                            setFormData({
                              ...formData, 
                              doctor_id: value,
                              consultation_fee: selectedDoctor?.consultation_fee ?? ""
                            });
                          }}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select doctor" />
                          </SelectTrigger>
                          <SelectContent>
                            {doctors.map((doctor) => (
                              <SelectItem key={doctor.id} value={doctor.id}>
                                {doctor.full_name} - {doctor.specialization}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="date">Date *</Label>
                          <Input
                            id="date"
                            type="date"
                            value={formData.appointment_date}
                            onChange={(e) => setFormData({...formData, appointment_date: e.target.value})}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="time">Time *</Label>
                          <Input
                            id="time"
                            type="time"
                            value={formData.appointment_time}
                            onChange={(e) => setFormData({...formData, appointment_time: e.target.value})}
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="reason">Reason for Visit</Label>
                        <Input
                          id="reason"
                          value={formData.reason}
                          onChange={(e) => setFormData({...formData, reason: e.target.value})}
                          placeholder="Brief description of the visit"
                        />
                      </div>

                      <div>
                        <Label htmlFor="fee">Consultation Fee</Label>
                        <Input
                          id="fee"
                          type="number"
                          step="0.01"
                          value={formData.consultation_fee}
                          onChange={(e) => setFormData({...formData, consultation_fee: e.target.value})}
                          placeholder="0.00"
                        />
                      </div>

                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button type="submit">Book Appointment</Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>

              {/* Stats Cards */}
              <div className="grid gap-4 md:grid-cols-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Today's Appointments</CardTitle>
                    <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {appointments.filter(a => a.appointment_date === new Date().toISOString().split('T')[0]).length}
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {appointments.filter(a => a.status === 'scheduled').length}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Completed</CardTitle>
                    <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {appointments.filter(a => a.status === 'completed').length}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      ${appointments.reduce((sum, a) => sum + Number(a.consultation_fee), 0).toFixed(2)}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Appointments Table */}
              <Card>
                <CardHeader>
                  <CardTitle>All Appointments</CardTitle>
                  <CardDescription>
                    Total {appointments.length} appointments
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="text-center py-8">Loading...</div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Appointment ID</TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead>Doctor</TableHead>
                          <TableHead>Date & Time</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Fee</TableHead>
                          <TableHead>Reason</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {appointments.map((appointment) => (
                          <TableRow key={appointment.id}>
                            <TableCell className="font-mono">{appointment.appointment_id}</TableCell>
                            <TableCell>
                              <div>
                                <div className="font-medium">{appointment.patients.full_name}</div>
                                <div className="text-sm text-muted-foreground">{appointment.patients.patient_id}</div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div>
                                <div className="font-medium">{appointment.doctors.full_name}</div>
                                <div className="text-sm text-muted-foreground">{appointment.doctors.specialization}</div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div>
                                <div>{new Date(appointment.appointment_date).toLocaleDateString()}</div>
                                <div className="text-sm text-muted-foreground">{appointment.appointment_time}</div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(appointment.status)}>
                                {appointment.status}
                              </Badge>
                            </TableCell>
                            <TableCell>${Number(appointment.consultation_fee).toFixed(2)}</TableCell>
                            <TableCell>{appointment.reason || "-"}</TableCell>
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

export default Appointments;