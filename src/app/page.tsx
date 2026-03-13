"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { studentSchema, StudentFormData } from "@/lib/validation";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function StudentForm() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(studentSchema),
  });

  function onSubmit(data: StudentFormData) {
    console.log(data);
  }

  return (
    <div className="flex justify-center py-10">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-2 gap-6 max-w-3xl"
      >

        <div>
          <Label>Name</Label>
          <Input {...register("name")} />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </div>

        <div>
          <Label>Roll Number</Label>
          <Input {...register("rollNumber")} />
          {errors.rollNumber && <p className="text-red-500">{errors.rollNumber.message}</p>}
        </div>

        <div>
          <Label>Father Name</Label>
          <Input {...register("fatherName")} />
          {errors.fatherName && <p className="text-red-500">{errors.fatherName.message}</p>}
        </div>

        <div>
          <Label>Mother Name</Label>
          <Input {...register("motherName")} />
          {errors.motherName && <p className="text-red-500">{errors.motherName.message}</p>}
        </div>

        <div>
          <Label>Email</Label>
          <Input {...register("email")} />
          {errors.email && <p className="text-red-500">{errors.email.message}</p>}
        </div>

        <div>
          <Label>Phone</Label>
          <Input {...register("phone")} />
          {errors.phone && <p className="text-red-500">{errors.phone.message}</p>}
        </div>

        <div>
          <Label>School Name</Label>
          <Input {...register("schoolName")} />
          {errors.schoolName && <p className="text-red-500">{errors.schoolName.message}</p>}
        </div>

        <div>
          <Label>Standard</Label>
          <Input type="number" {...register("standard")} />
          {errors.standard && <p className="text-red-500">{errors.standard.message}</p>}
        </div>

        <div className="col-span-2">
          <Label>Address</Label>
          <Input {...register("address")} />
          {errors.address && <p className="text-red-500">{errors.address.message}</p>}
        </div>

        <div>
          <Label>Father Salary</Label>
          <Input type="number" {...register("fatherSalary")} />
          {errors.fatherSalary && <p className="text-red-500">{errors.fatherSalary.message}</p>}
        </div>

        <div>
          <Label>Father Status</Label>
          <select
            {...register("fatherStatus")}
            className="border rounded p-2 w-full"
          >
            <option value="service">Service</option>
            <option value="retired">Retired</option>
          </select>
        </div>

        <div className="col-span-2">
          <Label>Mother Profession</Label>
          <Input {...register("motherProfession")} />
          {errors.motherProfession && (
            <p className="text-red-500">{errors.motherProfession.message}</p>
          )}
        </div>

        <div className="col-span-2">
          <Button type="submit" className="w-full">
            Submit
          </Button>
        </div>

      </form>
    </div>
  );
}