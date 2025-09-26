// import { useSelector, useDispatch } from 'react-redux'
// import { useEffect, useState } from 'react'
// import { RootState } from '@/store/store'
// import { setFilter, setCurrentPage, setEmployees } from '@/store/slices/employeeSlice'
// import { Button } from '@/components/ui/button'
// import { Badge } from '@/components/ui/badge'
// import { Input } from '@/components/ui/input'
// import { 
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select'
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from '@/components/ui/table'
// import { Checkbox } from '@/components/ui/checkbox'
// import { Avatar, AvatarFallback } from '@/components/ui/avatar'
// import { Plus, Search, Users, MoreVertical, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react'
// import { useNavigate } from 'react-router-dom'
// import {
//   Breadcrumb,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbList,
//   BreadcrumbPage,
//   BreadcrumbSeparator,
// } from "@/components/ui/breadcrumb"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter
// } from '@/components/ui/dialog'

// const Employees = () => {
//   const dispatch = useDispatch()
//   const navigate = useNavigate()
//   const { filteredEmployees, currentFilter, currentPage } = useSelector(
//     (state: RootState) => state.employee
//   )

//   const [loading, setLoading] = useState(true)
//   const [searchTerm, setSearchTerm] = useState('')
//   const [selectedRows, setSelectedRows] = useState<string[]>([])
//   const [designationFilter, setDesignationFilter] = useState('all')
//   const [rowsPerPage, setRowsPerPage] = useState(5)

//   const [isEditOpen, setIsEditOpen] = useState(false)
//   const [isViewOpen, setIsViewOpen] = useState(false)
//   const [currentEmployee, setCurrentEmployee] = useState<any>(null)

//   // Fetch employees from backend
//   useEffect(() => {
//     const fetchEmployees = async () => {
//       try {
//         setLoading(true)
//         const res = await fetch('http://localhost:5000/api/employees')
//         if (!res.ok) throw new Error('Failed to fetch employees')
//         const data = await res.json()

//         const employees = data.map((emp: any) => ({
//           id: emp._id,
//           uniqueId: emp.uniqueId,
//           firstName: emp.firstName,
//           middleName: emp.middleName,
//           lastName: emp.lastName,
//           email: emp.email,
//           phoneNumber: emp.phone,
//           dateOfBirth: emp.dob,
//           dateOfJoining: emp.dateOfJoining,
//           state: emp.state,
//           city: emp.city,
//           status: emp.status.toLowerCase(),
//           totalExperience: emp.experienceYears,
//           gender: emp.gender.toLowerCase(),
//           emergencyContactName: emp.emergencyContactName,
//           emergencyContactNumber: emp.emergencyContactNumber,
//           currentAddress: emp.currentAddress,
//           permanentAddress: emp.permanentAddress,
//           currentSalary: emp.currentSalary,
//           highestQualification: emp.highestQualification,
//           accountHolderName: emp.accountHolderName,
//           bankName: emp.bankName,
//           accountNumber: emp.accountNumber,
//           ifscCode: emp.ifscCode,
//           designation: emp.designation,
//           technologies: emp.technologies || [],
//           note: emp.notes || '',
//         }))

//         dispatch(setEmployees(employees))
//       } catch (error) {
//         console.error('Error fetching employees:', error)
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchEmployees()
//   }, [dispatch])

//   // Handlers
//   const handleFilterChange = (filter: 'all' | 'active' | 'banned') => {
//     dispatch(setFilter(filter))
//   }

//   const handlePageChange = (page: number) => {
//     dispatch(setCurrentPage(page))
//   }

//   const handleCreateEmployee = () => {
//     navigate('/dashboard/employees/create')
//   }

//   const handleRowSelect = (employeeId: string) => {
//     setSelectedRows(prev => 
//       prev.includes(employeeId) 
//         ? prev.filter(id => id !== employeeId)
//         : [...prev, employeeId]
//     )
//   }

//   const handleSelectAll = () => {
//     if (selectedRows.length === paginatedEmployees.length) {
//       setSelectedRows([])
//     } else {
//       setSelectedRows(paginatedEmployees.map(emp => emp.id))
//     }
//   }

//   // CRUD Handlers
//   const handleEdit = (employee: any) => {
//     setCurrentEmployee(employee)
//     setIsEditOpen(true)
//   }

//   const handleView = (employee: any) => {
//     setCurrentEmployee(employee)
//     setIsViewOpen(true)
//   }

//   const handleDelete = async (employeeId: string) => {
//     if(!window.confirm("Are you sure you want to delete this employee?")) return;

//     try {
//       const res = await fetch(`http://localhost:5000/api/employees/${employeeId}`, {
//         method: 'DELETE'
//       })
//       if(!res.ok) throw new Error("Failed to delete employee")

//       dispatch(setEmployees(filteredEmployees.filter(emp => emp.id !== employeeId)))
//       alert("Employee deleted successfully!")
//     } catch(err) {
//       console.error(err)
//       alert("Error deleting employee")
//     }
//   }

//   const handleSaveEdit = async (updatedData: any) => {
//     if (!currentEmployee) return

//     try {
//       const res = await fetch(`http://localhost:5000/api/employees/${currentEmployee.id}`, {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(updatedData)
//       })
//       if(!res.ok) throw new Error("Failed to update employee")
//       const updatedEmployee = await res.json()

//       dispatch(setEmployees(filteredEmployees.map(emp => emp.id === updatedEmployee._id ? {
//         ...emp,
//         ...updatedEmployee
//       } : emp)))

//       setIsEditOpen(false)
//       setCurrentEmployee(null)
//       alert("Employee updated successfully!")
//     } catch(err) {
//       console.error(err)
//       alert("Error updating employee")
//     }
//   }

//   // Filter & Search
//   const searchFilteredEmployees = filteredEmployees.filter(employee => {
//     const matchesSearch = employee.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       employee.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       employee.uniqueId.toLowerCase().includes(searchTerm.toLowerCase())
    
//     const matchesDesignation = designationFilter === 'all' || 
//       employee.designation.toLowerCase().includes(designationFilter.toLowerCase())
    
//     return matchesSearch && matchesDesignation
//   })

//   // Pagination
//   const startIndex = (currentPage - 1) * rowsPerPage
//   const endIndex = startIndex + rowsPerPage
//   const paginatedEmployees = searchFilteredEmployees.slice(startIndex, endIndex)
//   const totalPages = Math.ceil(searchFilteredEmployees.length / rowsPerPage)

//   const getInitials = (firstName: string, lastName: string) => {
//     return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
//   }

//   return (
//     <div className="flex-1 space-y-6 p-6">
//       {/* Breadcrumb */}
//       <Breadcrumb>
//         <BreadcrumbList>
//           <BreadcrumbItem>
//             <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
//           </BreadcrumbItem>
//           <BreadcrumbSeparator />
//           <BreadcrumbItem>
//             <BreadcrumbLink href="/dashboard/employees">Employee</BreadcrumbLink>
//           </BreadcrumbItem>
//           <BreadcrumbSeparator />
//           <BreadcrumbItem>
//             <BreadcrumbPage>List</BreadcrumbPage>
//           </BreadcrumbItem>
//         </BreadcrumbList>
//       </Breadcrumb>

//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <h1 className="text-3xl font-bold tracking-tight">Employee List</h1>
//         <Button 
//           onClick={handleCreateEmployee}
//           className="bg-accent hover:bg-accent/90 text-white"
//         >
//           <Plus className="mr-2 h-4 w-4" />
//           New Employee
//         </Button>
//       </div>

//       {/* Filter Tabs */}
//       <div className="flex gap-1 border-b">
//         <Button variant={currentFilter === 'all' ? 'default' : 'ghost'} onClick={() => handleFilterChange('all')}>All</Button>
//         <Button variant={currentFilter === 'active' ? 'default' : 'ghost'} onClick={() => handleFilterChange('active')}>Active</Button>
//         <Button variant={currentFilter === 'banned' ? 'default' : 'ghost'} onClick={() => handleFilterChange('banned')}>Banned</Button>
//       </div>

//       {/* Filters & Search */}
//       <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
//         <div className="flex gap-4 items-center">
//           <div className="flex flex-col gap-1">
//             <span className="text-sm text-muted-foreground">Designation</span>
//             <Select value={designationFilter} onValueChange={setDesignationFilter}>
//               <SelectTrigger className="w-40">
//                 <SelectValue placeholder="All" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="all">All</SelectItem>
//                 <SelectItem value="software engineer">Software Engineer</SelectItem>
//                 <SelectItem value="senior developer">Senior Developer</SelectItem>
//                 <SelectItem value="devops engineer">DevOps Engineer</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>
//         </div>

//         <div className="relative w-full sm:w-64 ml-auto">
//           <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
//           <Input
//             placeholder="Search employee..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="pl-10"
//           />
//         </div>
//       </div>

//       {/* Employee Table */}
//       {loading ? (
//         <p className="text-center py-12">Loading employees...</p>
//       ) : (
//         <div className="border rounded-lg">
//           {paginatedEmployees.length === 0 ? (
//             <div className="text-center py-12">
//               <Users className="mx-auto h-12 w-12 text-muted-foreground" />
//               <h3 className="mt-4 text-lg font-semibold">No employees found</h3>
//               <p className="text-muted-foreground">
//                 {searchTerm ? 'No employees match your search criteria.' : 'No employees in this category.'}
//               </p>
//             </div>
//           ) : (
//             <>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead className="w-12">
//                       <Checkbox
//                         checked={selectedRows.length === paginatedEmployees.length && paginatedEmployees.length > 0}
//                         onCheckedChange={handleSelectAll}
//                       />
//                     </TableHead>
//                     <TableHead>
//                       <div className="flex items-center gap-2 cursor-pointer">
//                         Name
//                         <ArrowUpDown className="h-4 w-4" />
//                       </div>
//                     </TableHead>
//                     <TableHead>Phone Number</TableHead>
//                     <TableHead>Designation</TableHead>
//                     <TableHead>Technologies</TableHead>
//                     <TableHead>Status</TableHead>
//                     <TableHead className="w-12"></TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {paginatedEmployees.map((employee) => (
//                     <TableRow key={employee.id}>
//                       <TableCell>
//                         <Checkbox
//                           checked={selectedRows.includes(employee.id)}
//                           onCheckedChange={() => handleRowSelect(employee.id)}
//                         />
//                       </TableCell>
//                       <TableCell>
//                         <div className="flex items-center gap-3">
//                           <Avatar className="h-8 w-8">
//                             <AvatarFallback className="bg-muted text-xs">
//                               {getInitials(employee.firstName, employee.lastName)}
//                             </AvatarFallback>
//                           </Avatar>
//                           <span className="font-medium">{employee.firstName} {employee.lastName}</span>
//                         </div>
//                       </TableCell>
//                       <TableCell>{employee.phoneNumber}</TableCell>
//                       <TableCell>{employee.designation}</TableCell>
//                       <TableCell>
//                         <div className="flex flex-wrap gap-1">
//                           {employee.technologies?.slice(0, 2).map((tech, index) => (
//                             <span key={index} className="text-sm text-muted-foreground">
//                               {tech}{index < employee.technologies.slice(0, 2).length - 1 ? ',' : ''}
//                             </span>
//                           ))}
//                           {employee.technologies?.length > 2 && <span className="text-sm text-muted-foreground">...</span>}
//                         </div>
//                       </TableCell>
//                       <TableCell>
//                         <Badge variant={employee.status === 'active' ? 'default' : 'destructive'}>
//                           {employee.status === 'active' ? 'Active' : 'Banned'}
//                         </Badge>
//                       </TableCell>
//                       <TableCell>
//                         <DropdownMenu>
//                           <DropdownMenuTrigger asChild>
//                             <Button variant="ghost" size="sm">
//                               <MoreVertical className="h-4 w-4" />
//                             </Button>
//                           </DropdownMenuTrigger>
//                           <DropdownMenuContent align="end">
//                             <DropdownMenuItem onClick={() => handleEdit(employee)}>Edit</DropdownMenuItem>
//                             <DropdownMenuItem onClick={() => handleView(employee)}>View Details</DropdownMenuItem>
//                             <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(employee.id)}>Delete</DropdownMenuItem>
//                           </DropdownMenuContent>
//                         </DropdownMenu>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>

//               {/* Pagination */}
//               <div className="flex items-center justify-end space-x-2 p-4">
//                 <Button
//                   variant="outline"
//                   size="sm"
//                   disabled={currentPage === 1}
//                   onClick={() => handlePageChange(currentPage - 1)}
//                 >
//                   <ChevronLeft className="h-4 w-4" />
//                 </Button>
//                 <span className="text-sm text-muted-foreground">
//                   Page {currentPage} of {totalPages}
//                 </span>
//                 <Button
//                   variant="outline"
//                   size="sm"
//                   disabled={currentPage === totalPages || totalPages === 0}
//                   onClick={() => handlePageChange(currentPage + 1)}
//                 >
//                   <ChevronRight className="h-4 w-4" />
//                 </Button>
//               </div>
//             </>
//           )}
//         </div>
//       )}

//       {/* Edit Modal */}
//       <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>Edit Employee</DialogTitle>
//           </DialogHeader>
//           {currentEmployee && (
//             <div className="space-y-4">
//               <Input
//                 placeholder="First Name"
//                 value={currentEmployee.firstName}
//                 onChange={(e) => setCurrentEmployee({...currentEmployee, firstName: e.target.value})}
//               />
//               <Input
//                 placeholder="Last Name"
//                 value={currentEmployee.lastName}
//                 onChange={(e) => setCurrentEmployee({...currentEmployee, lastName: e.target.value})}
//               />
//               <Input
//                 placeholder="Email"
//                 value={currentEmployee.email}
//                 onChange={(e) => setCurrentEmployee({...currentEmployee, email: e.target.value})}
//               />
//               <Input
//                 placeholder="Phone Number"
//                 value={currentEmployee.phoneNumber}
//                 onChange={(e) => setCurrentEmployee({...currentEmployee, phoneNumber: e.target.value})}
//               />
//               <Input
//                 placeholder="Designation"
//                 value={currentEmployee.designation}
//                 onChange={(e) => setCurrentEmployee({...currentEmployee, designation: e.target.value})}
//               />
//             </div>
//           )}
//           <DialogFooter>
//             <Button onClick={() => currentEmployee && handleSaveEdit(currentEmployee)}>Save</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* View Modal */}
//       <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>Employee Details</DialogTitle>
//           </DialogHeader>
//           {currentEmployee && (
//             <div className="space-y-2 text-sm">
//               <p><strong>ID:</strong> {currentEmployee.uniqueId}</p>
//               <p><strong>Name:</strong> {currentEmployee.firstName} {currentEmployee.middleName} {currentEmployee.lastName}</p>
//               <p><strong>Email:</strong> {currentEmployee.email}</p>
//               <p><strong>Phone:</strong> {currentEmployee.phoneNumber}</p>
//               <p><strong>Designation:</strong> {currentEmployee.designation}</p>
//               <p><strong>Status:</strong> {currentEmployee.status}</p>
//               <p><strong>Technologies:</strong> {currentEmployee.technologies.join(', ')}</p>
//               <p><strong>Address:</strong> {currentEmployee.currentAddress}</p>
//               <p><strong>Salary:</strong> ${currentEmployee.currentSalary}</p>
//             </div>
//           )}
//           <DialogFooter>
//             <Button onClick={() => setIsViewOpen(false)}>Close</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   )
// }

// export default Employees










import { useSelector, useDispatch } from 'react-redux'
import { useEffect, useState } from 'react'
import { RootState } from '@/store/store'
import { setFilter, setCurrentPage, setEmployees } from '@/store/slices/employeeSlice'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Plus, Search, Users, MoreVertical, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog'

const Employees = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { filteredEmployees, currentFilter, currentPage } = useSelector(
    (state: RootState) => state.employee
  )

  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [designationFilter, setDesignationFilter] = useState('all')
  const [rowsPerPage, setRowsPerPage] = useState(5)

  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isViewOpen, setIsViewOpen] = useState(false)
  const [currentEmployee, setCurrentEmployee] = useState<any>(null)

  // Fetch employees from backend
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true)
        const res = await fetch('http://localhost:5000/api/employees')
        if (!res.ok) throw new Error('Failed to fetch employees')
        const data = await res.json()

        const employees = data.map((emp: any) => ({
          id: emp._id,
          uniqueId: emp.uniqueId,
          firstName: emp.firstName,
          middleName: emp.middleName,
          lastName: emp.lastName,
          email: emp.email,
          phoneNumber: emp.phone,
          dateOfBirth: emp.dob,
          dateOfJoining: emp.dateOfJoining,
          state: emp.state,
          city: emp.city,
          status: emp.status.toLowerCase(),
          totalExperience: emp.experienceYears,
          gender: emp.gender.toLowerCase(),
          emergencyContactName: emp.emergencyContactName,
          emergencyContactNumber: emp.emergencyContactNumber,
          currentAddress: emp.currentAddress,
          permanentAddress: emp.permanentAddress,
          currentSalary: emp.currentSalary,
          highestQualification: emp.highestQualification,
          accountHolderName: emp.accountHolderName,
          bankName: emp.bankName,
          accountNumber: emp.accountNumber,
          ifscCode: emp.ifscCode,
          designation: emp.designation,
          technologies: emp.technologies || [],
          note: emp.notes || '',
        }))

        dispatch(setEmployees(employees))
      } catch (error) {
        console.error('Error fetching employees:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEmployees()
  }, [dispatch])

  // Handlers
  const handleFilterChange = (filter: 'all' | 'active' | 'banned') => {
    dispatch(setFilter(filter))
  }

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page))
  }

  const handleCreateEmployee = () => {
    navigate('/dashboard/employees/create')
  }

  const handleRowSelect = (employeeId: string) => {
    setSelectedRows(prev => 
      prev.includes(employeeId) 
        ? prev.filter(id => id !== employeeId)
        : [...prev, employeeId]
    )
  }

  const handleSelectAll = () => {
    if (selectedRows.length === paginatedEmployees.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(paginatedEmployees.map(emp => emp.id))
    }
  }

  // CRUD Handlers
  const handleEdit = (employee: any) => {
    setCurrentEmployee(employee)
    setIsEditOpen(true)
  }

  const handleView = (employee: any) => {
    setCurrentEmployee(employee)
    setIsViewOpen(true)
  }

  // ✅ Delete API
  const handleDelete = async (employeeId: string) => {
    if(!window.confirm("Are you sure you want to delete this employee?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/employees/${employeeId}`, {
        method: 'DELETE'
      })
      if(!res.ok) throw new Error("Failed to delete employee")

      // Redux state update
      dispatch(setEmployees(filteredEmployees.filter(emp => emp.id !== employeeId)))

      alert("Employee deleted successfully!")
    } catch(err) {
      console.error(err)
      alert("Error deleting employee")
    }
  }

  // ✅ Update API
  const handleSaveEdit = async (updatedData: any) => {
    if (!currentEmployee) return

    try {
      const res = await fetch(`http://localhost:5000/api/employees/68d3c388804d540e638256fd`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
      })
      if(!res.ok) throw new Error("Failed to update employee")
      const updatedEmployee = await res.json()

      // Redux update
      dispatch(
        setEmployees(
          filteredEmployees.map(emp =>
            emp.id === currentEmployee.id
              ? {
                  ...emp,
                  id: updatedEmployee._id,
                  uniqueId: updatedEmployee.uniqueId,
                  firstName: updatedEmployee.firstName,
                  middleName: updatedEmployee.middleName,
                  lastName: updatedEmployee.lastName,
                  email: updatedEmployee.email,
                  phoneNumber: updatedEmployee.phone,
                  designation: updatedEmployee.designation,
                  status: updatedEmployee.status.toLowerCase(),
                  technologies: updatedEmployee.technologies || [],
                  note: updatedEmployee.notes || "",
                }
              : emp
          )
        )
      )

      setIsEditOpen(false)
      setCurrentEmployee(null)
      alert("Employee updated successfully!")
    } catch(err) {
      console.error(err)
      alert("Error updating employee")
    }
  }

  // Filter & Search
  const searchFilteredEmployees = filteredEmployees.filter(employee => {
    const matchesSearch = employee.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.uniqueId.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesDesignation = designationFilter === 'all' || 
      employee.designation.toLowerCase().includes(designationFilter.toLowerCase())
    
    return matchesSearch && matchesDesignation
  })

  // Pagination
  const startIndex = (currentPage - 1) * rowsPerPage
  const endIndex = startIndex + rowsPerPage
  const paginatedEmployees = searchFilteredEmployees.slice(startIndex, endIndex)
  const totalPages = Math.ceil(searchFilteredEmployees.length / rowsPerPage)

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard/employees">Employee</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>List</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Employee List</h1>
        <Button 
          onClick={handleCreateEmployee}
          className="bg-accent hover:bg-accent/90 text-white"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Employee
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1 border-b">
        <Button variant={currentFilter === 'all' ? 'default' : 'ghost'} onClick={() => handleFilterChange('all')}>All</Button>
        <Button variant={currentFilter === 'active' ? 'default' : 'ghost'} onClick={() => handleFilterChange('active')}>Active</Button>
        <Button variant={currentFilter === 'banned' ? 'default' : 'ghost'} onClick={() => handleFilterChange('banned')}>Banned</Button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="flex gap-4 items-center">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-muted-foreground">Designation</span>
            <Select value={designationFilter} onValueChange={setDesignationFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="software engineer">Software Engineer</SelectItem>
                <SelectItem value="senior developer">Senior Developer</SelectItem>
                <SelectItem value="devops engineer">DevOps Engineer</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="relative w-full sm:w-64 ml-auto">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search employee..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Employee Table */}
      {loading ? (
        <p className="text-center py-12">Loading employees...</p>
      ) : (
        <div className="border rounded-lg">
          {paginatedEmployees.length === 0 ? (
            <div className="text-center py-12">
              <Users className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">No employees found</h3>
              <p className="text-muted-foreground">
                {searchTerm ? 'No employees match your search criteria.' : 'No employees in this category.'}
              </p>
            </div>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedRows.length === paginatedEmployees.length && paginatedEmployees.length > 0}
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead>
                      <div className="flex items-center gap-2 cursor-pointer">
                        Name
                        <ArrowUpDown className="h-4 w-4" />
                      </div>
                    </TableHead>
                    <TableHead>Phone Number</TableHead>
                    <TableHead>Designation</TableHead>
                    <TableHead>Technologies</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedEmployees.map((employee) => (
                    <TableRow key={employee.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedRows.includes(employee.id)}
                          onCheckedChange={() => handleRowSelect(employee.id)}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-muted text-xs">
                              {getInitials(employee.firstName, employee.lastName)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{employee.firstName} {employee.lastName}</span>
                        </div>
                      </TableCell>
                      <TableCell>{employee.phoneNumber}</TableCell>
                      <TableCell>{employee.designation}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {employee.technologies?.slice(0, 2).map((tech, index) => (
                            <span key={index} className="text-sm text-muted-foreground">
                              {tech}{index < employee.technologies.slice(0, 2).length - 1 ? ',' : ''}
                            </span>
                          ))}
                          {employee.technologies?.length > 2 && <span className="text-sm text-muted-foreground">...</span>}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={employee.status === 'active' ? 'default' : 'destructive'}>
                          {employee.status === 'active' ? 'Active' : 'Banned'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleEdit(employee)}>Edit</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleView(employee)}>View Details</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(employee.id)}>Delete</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {/* Pagination */}
              <div className="flex items-center justify-end space-x-2 p-4">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm text-muted-foreground">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages || totalPages === 0}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Edit Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Employee</DialogTitle>
          </DialogHeader>
          {currentEmployee && (
            <div className="space-y-4">
              <Input
                placeholder="First Name"
                value={currentEmployee.firstName}
                onChange={(e) => setCurrentEmployee({...currentEmployee, firstName: e.target.value})}
              />
              <Input
                placeholder="Last Name"
                value={currentEmployee.lastName}
                onChange={(e) => setCurrentEmployee({...currentEmployee, lastName: e.target.value})}
              />
              <Input
                placeholder="Email"
                value={currentEmployee.email}
                onChange={(e) => setCurrentEmployee({...currentEmployee, email: e.target.value})}
              />
              <Input
                placeholder="Phone Number"
                value={currentEmployee.phoneNumber}
                onChange={(e) => setCurrentEmployee({...currentEmployee, phoneNumber: e.target.value})}
              />
              <Input
                placeholder="Designation"
                value={currentEmployee.designation}
                onChange={(e) => setCurrentEmployee({...currentEmployee, designation: e.target.value})}
              />
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => currentEmployee && handleSaveEdit(currentEmployee)}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Modal */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Employee Details</DialogTitle>
          </DialogHeader>
          {currentEmployee && (
            <div className="space-y-2 text-sm">
              <p><strong>ID:</strong> {currentEmployee.uniqueId}</p>
              <p><strong>Name:</strong> {currentEmployee.firstName} {currentEmployee.middleName} {currentEmployee.lastName}</p>
              <p><strong>Email:</strong> {currentEmployee.email}</p>
              <p><strong>Phone:</strong> {currentEmployee.phoneNumber}</p>
              <p><strong>Designation:</strong> {currentEmployee.designation}</p>
              <p><strong>Status:</strong> {currentEmployee.status}</p>
              <p><strong>Technologies:</strong> {currentEmployee.technologies.join(', ')}</p>
              <p><strong>Address:</strong> {currentEmployee.currentAddress}</p>
              <p><strong>Salary:</strong> ${currentEmployee.currentSalary}</p>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setIsViewOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Employees
