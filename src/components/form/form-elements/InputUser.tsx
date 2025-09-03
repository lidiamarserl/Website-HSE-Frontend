import { useState } from "react";
import Input from "../input/InputField";
import Select from "../Select";
import Button from "../../ui/button/Button";
import ComponentCard from "../../common/ComponentCard";
import Label from "../Label";

export default function InputUser() {
  const options = [
    { value: "marketing", label: "Marketing" },
    { value: "template", label: "Template" },
    { value: "development", label: "Development" },
  ];
  const handleSelectChange = (value: string) => {
    console.log("Selected value:", value);
  };
  
  return (
    <ComponentCard title="Add User">
      <div className="grid grid-cols-4 gap-6 xl:grid-cols-4">
        <div>
          <Label htmlFor="input">Name</Label>
          <Input type="text" id="input" placeholder="Input Your Name" />
        </div>
        <div>
          <Label htmlFor="inputTwo">Username</Label>
          <Input type="text" id="inputTwo" placeholder="Input Username" />
        </div>
        <div>
          <Label>Departmen</Label>
          <Select
            options={options}
            placeholder="Select an option"
            onChange={handleSelectChange}
            className="dark:bg-dark-900"
          />
        </div>
        <div>
          <Label>Role</Label>
          <Select
            options={options}
            placeholder="Select an option"
            onChange={handleSelectChange}
            className="dark:bg-dark-900"
          />
        </div>
      </div>

      <div className="flex items-center gap-5">
        <Button size="sm" variant="primary">
          Save
        </Button>
        <Button size="sm" variant="error">
          Cancel
        </Button>
      </div>
    </ComponentCard>
  );
}
