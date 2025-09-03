import { useState } from "react";
import Input from "../input/InputField";
import Select from "../Select";
import Button from "../../ui/button/Button";
import ComponentCard from "../../common/ComponentCard";
import { CalenderIcon, EyeCloseIcon, EyeIcon, TimeIcon } from "../../../icons";
import { AreaService, CategoryService, DocumentService, DocumentFileService, InspectionService, InstitutionService, LocationService, ModelService, PICService, RoleService, SeriesService, StatusService, UserService, VendorService } from "../../../api";

import Label from "../Label";
// import Datepicker from "react-tailwindcss-datepicker";
// import DatePicker from "react-flatpickr";
// import Datepicker from "flowbite";
// import { Datepicker } from "flowbite-datepicker";
// import 'flowbite';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Flatpickr from "react-flatpickr";

export default function InputDocument() {
  const [value, setValue] = useState({
    startDate: null,
    endDate: null,
  });
  const [postingDate, setPostingDate] = useState<Date | null>(null);
  const [expDate, setExpDate] = useState<Date | null>(null);

  const handleDateChange = (date: Date[]) => {
    setExpDate(date[0].toLocaleString()); // Handle selected date and format it
  };
  const options = [
    { value: "marketing", label: "Marketing" },
    { value: "template", label: "Template" },
    { value: "development", label: "Development" },
  ];
  const handleSelectChange = (value: string) => {
    console.log("Selected value:", value);
  };

  return (
    <ComponentCard title="Add Document">
      <div className="grid grid-cols-4 gap-6 xl:grid-cols-2">
        <div>
          <Label htmlFor="input">No Document</Label>
          <Input type="text" id="input" placeholder="Input Your Name" />
        </div>
        <div>
          <Label htmlFor="input">Capacity</Label>
          <Input type="text" id="input" placeholder="Input Your Name" />
        </div>
        <div>
          <Label htmlFor="input">Description</Label>
          <Input type="text" id="input" placeholder="Input Your Name" />
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-1">
          <Label htmlFor="datePicker">Input Post Date</Label>
          {/* <div> */}
          <DatePicker
            value={postingDate} // Set the value to the state
            onChange={handleDateChange} // Handle the date change
            options={{
              dateFormat: "YYYY-MM-DD", // Set the date format
            }}
            placeholderText="YYYY-MM-DD"
            className="h-11 w-full rounded-lg border appearance-none px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 focus:outline-none focus:ring  dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30  bg-transparent text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-brand-500/20 dark:border-gray-700  dark:focus:border-brand-800"
          />
          {/* <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
            <CalenderIcon className="size-6" />
          </span> */}
          {/* </div> */}
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-1">
          <Label htmlFor="datePicker">Input Exp Date</Label>
          {/* <div className="relative flatpickr-wrapper"> */}
          <DatePicker
            value={expDate} // Set the value to the state
            onChange={handleDateChange} // Handle the date change
            options={{
              dateFormat: "YYYY-MM-DD", // Set the date format
            }}
            placeholderText="YYYY-MM-DD"
            className="h-11 w-full rounded-lg border appearance-none px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 focus:outline-none focus:ring  dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30  bg-transparent text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-brand-500/20 dark:border-gray-700  dark:focus:border-brand-800"
          />
          {/* <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
            <CalenderIcon className="size-6" />     
          </span> */}
          {/* </div> */}
        </div>
        
        <div>
          <Label htmlFor="input">No PR</Label>
          <Input type="text" id="input" placeholder="Input Your Name" />
        </div>
        <div>
          <Label>Category</Label>
          <Select
            options={options}
            placeholder="Select an option"
            onChange={handleSelectChange}
            className="dark:bg-dark-900"
          />
        </div>
        <div>
          <Label>Institution</Label>
          <Select
            options={options}
            placeholder="Select an option"
            onChange={handleSelectChange}
            className="dark:bg-dark-900"
          />
        </div>
        <div>
          <Label>Model</Label>
          <Select
            options={options}
            placeholder="Select an option"
            onChange={handleSelectChange}
            className="dark:bg-dark-900"
          />
        </div>
        <div>
          <Label>Series</Label>
          <Select
            options={options}
            placeholder="Select an option"
            onChange={handleSelectChange}
            className="dark:bg-dark-900"
          />
        </div>
        <div>
          <Label>Area</Label>
          <Select
            options={options}
            placeholder="Select an option"
            onChange={handleSelectChange}
            className="dark:bg-dark-900"
          />
        </div>
        <div>
          <Label>Vendor</Label>
          <Select
            options={options}
            placeholder="Select an option"
            onChange={handleSelectChange}
            className="dark:bg-dark-900"
          />
        </div>
        <div>
          <Label>PIC</Label>
          <Select
            options={options}
            placeholder="Select an option"
            onChange={handleSelectChange}
            className="dark:bg-dark-900"
          />
        </div>
        <div>
          <Label>Location</Label>
          <Select
            options={options}
            placeholder="Select an option"
            onChange={handleSelectChange}
            className="dark:bg-dark-900"
          />
        </div>
        <div>
          <Label>Status</Label>
          <Select
            options={options}
            placeholder="Select an option"
            onChange={handleSelectChange}
            className="dark:bg-dark-900"
          />
        </div>
        <div>
          <Label htmlFor="input">Cost</Label>
          <Input type="text" id="input" placeholder="Input Your Name" />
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
